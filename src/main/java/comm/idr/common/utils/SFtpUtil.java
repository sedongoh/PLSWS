package idr.common.utils;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Properties;

import org.apache.commons.lang.StringUtils;
import org.apache.commons.net.ftp.FTPClient;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.util.Assert;

import com.jcraft.jsch.Channel;
import com.jcraft.jsch.ChannelSftp;
import com.jcraft.jsch.JSch;
import com.jcraft.jsch.Session;
import com.jcraft.jsch.SftpException;

/**
 * 서버에 업로드/다운로드 하는 간단한 SFTP 구현체
 * 
 * @author
 */
@Service
public class SFtpUtil {

	private Logger logger = LoggerFactory.getLogger(SFtpUtil.class);

	private Session session = null;

	private Channel channel = null;

	private ChannelSftp channelSftp = null;

	private String serverIp;

	public void setServerIp(String serverIp) {
		this.serverIp = serverIp;
	}

	private int port;

	private String userId;

	private String passwd;

	private String encoding;

	private String rootPath;

	private List<String> localFileFullPaths;

	private List<String> remoteFileFullPaths;

	public void init() {
		this.localFileFullPaths = new ArrayList<String>();
		this.remoteFileFullPaths = new ArrayList<String>();
	}

	public void setSpec(Properties appProperties, String spec) {
		this.serverIp = appProperties.getProperty("bqs.ftp." + spec
				+ ".serverIp");
		this.port = Integer.parseInt(appProperties.getProperty("bqs.ftp."
				+ spec + ".port", "21"));
		this.userId = appProperties.getProperty("bqs.ftp." + spec + ".user");
		this.passwd = appProperties.getProperty("bqs.ftp." + spec + ".pwd");
		this.encoding = appProperties.getProperty(
				"bqs.ftp." + spec + ".encode", "UTF-8");
		this.rootPath = appProperties.getProperty("bqs.ftp." + spec
				+ ".rootPath", "");
	}

	/**
	 * 파일 다운로드
	 * 
	 * @param remoteFileFullPath
	 *            서버 저장 패스
	 * @param localFileFullPath
	 *            로컬 리소스 경로
	 * @return 다운로드 성공 여부
	 * @throws Exception
	 */
	public void download(String remoteFileFullPath, String localFileFullPath)
			throws Exception {
		InputStream in = null;
		FileOutputStream out = null;
		JSch jsch = new JSch();
		try {
			Assert.hasText(localFileFullPath);
			Assert.hasText(remoteFileFullPath);

			// if(!StringUtil.getText(encoding).equals("")){
			// ftpClient.setControlEncoding(encoding);
			// }

			// ftp 접속
			connect(jsch);

			// 기본 디렉토리로 이동
			String sourceDir = remoteFileFullPath.substring(0,
					remoteFileFullPath.lastIndexOf("/"));
			String sourceFIle = remoteFileFullPath.substring(
					remoteFileFullPath.lastIndexOf("/") + 1,
					remoteFileFullPath.length());
			cdDir(sourceDir);

			in = channelSftp.get(sourceFIle);
			out = new FileOutputStream(new File(localFileFullPath));
			int i;
			while ((i = in.read()) != -1) {
				out.write(i);
			}

			logger.info("download finished: {}", rootPath + "/"
					+ remoteFileFullPath);
		} catch (Exception e) {
			logger.error("download fail!", e);
			throw new Exception("파일 전송에 실패하였습니다.");
		} finally {
			try {
				out.close();
				in.close();
				disconnect();
			} catch (IOException e) {
				e.getMessage();
			}
		}
	}

	public void downloads() throws Exception {
		downloads(remoteFileFullPaths, localFileFullPaths);
	}

	/**
	 * 파일 다운로드
	 * 
	 * @param remoteFileFullPaths
	 *            서버 저장 패스
	 * @param localFileFullPaths
	 *            로컬 리소스 경로
	 * @return 다운로드 성공 여부
	 * @throws Exception
	 */
	public void downloads(List<String> remoteFileFullPaths,
			List<String> localFileFullPaths) throws Exception {
		InputStream in = null;
		FileOutputStream out = null;
		JSch jsch = new JSch();
		try {

			// if(!StringUtil.getText(encoding).equals("")){
			// ftpClient.setControlEncoding(encoding);
			// }

			// ftp 접속
			connect(jsch);

			for (int i = 0; i < remoteFileFullPaths.size(); i++) {
				String localFileFullPath = localFileFullPaths.get(i);
				String remoteFileFullPath = remoteFileFullPaths.get(i);

				String sourceDir = remoteFileFullPath.substring(0,
						remoteFileFullPath.lastIndexOf("/"));
				String sourceFIle = remoteFileFullPath.substring(
						remoteFileFullPath.lastIndexOf("/") + 1,
						remoteFileFullPath.length());
				cdDir(sourceDir);

				String localFileFullPath2 = localFileFullPath.substring(0,
						localFileFullPath.lastIndexOf("/"));
				new File(localFileFullPath2).mkdirs();

				in = channelSftp.get(sourceFIle);
				out = new FileOutputStream(new File(localFileFullPath));
				int j;
				while ((j = in.read()) != -1) {
					out.write(j);
				}

				logger.info("download finished: {}", rootPath + "/"
						+ remoteFileFullPath);
			}
		} catch (Exception e) {
			logger.error("download fail!", e);
			throw new Exception("파일 전송에 실패하였습니다.");
		} finally {
			try {
				out.close();
				in.close();
				disconnect();
			} catch (IOException e) {
				e.getMessage();
			}
		}
	}

	/**
	 * 파일 업로드
	 * 
	 * @param localFileFullPath
	 *            업로드할 파일의 절대 경로
	 * @param remoteFileFullPath
	 *            서버에 저장할 절대 경로
	 * @return 업로드 성공 여부
	 * @throws Exception
	 */
	public void upload(String localFileFullPath, String remoteFileFullPath)
			throws Exception {
		FileInputStream is = null;
		JSch jsch = new JSch();

		try {
			// if(!StringUtil.getText(encoding).equals("")){
			// ftpClient.setControlEncoding(encoding);
			// }

			// ftp 접속
			connect(jsch);

			// 기본 디렉토리로 이동
			String sourceDir = remoteFileFullPath.substring(0,
					remoteFileFullPath.lastIndexOf("/"));
			cdDir(sourceDir);
			is = new FileInputStream(localFileFullPath);
			channelSftp.put(is, new File(remoteFileFullPath).getName(),
					ChannelSftp.OVERWRITE);
		} catch (Exception e) {
			logger.error("upload fail!", e);
			throw new Exception("파일 전송에 실패하였습니다.");
		} finally {
			try {
				is.close();
				disconnect();
			} catch (IOException e) {
				e.getMessage();
			}
		}
	}

	public void uploads() throws Exception {
		uploads(localFileFullPaths, remoteFileFullPaths);
	}

	/**
	 * 파일 업로드
	 * 
	 * @param localFileFullPath
	 *            업로드할 파일의 절대 경로
	 * @param remoteFileFullPath
	 *            서버에 저장할 절대 경로
	 * @return 업로드 성공 여부
	 * @throws Exception
	 */
	public void uploads(List<String> localFileFullPaths,
			List<String> remoteFileFullPaths) throws Exception {
		FileInputStream in = null;
		JSch jsch = new JSch();

		try {
			// if(!StringUtil.getText(encoding).equals("")){
			// ftpClient.setControlEncoding(encoding);
			// }

			// ftp 접속
			connect(jsch);

			for (int i = 0; i < remoteFileFullPaths.size(); i++) {
				String localFileFullPath = localFileFullPaths.get(i);
				String remoteFileFullPath = remoteFileFullPaths.get(i);

				// 기본 디렉토리로 이동
				String sourceDir = remoteFileFullPath.substring(0,
						remoteFileFullPath.lastIndexOf("/"));
				cdDir(sourceDir);

				File file = new File(localFileFullPath);
				in = new FileInputStream(file);

				InputStream is = new ByteArrayInputStream(file.getName()
						.toString().getBytes("UTF-8"));
				channelSftp.put(is, new File(remoteFileFullPath).getName(),
						ChannelSftp.OVERWRITE);

				// channelSftp.put(in, file.getName(), ChannelSftp.OVERWRITE);
			}
		} catch (Exception e) {
			logger.error("upload fail! : " + e.toString());
			throw new Exception("파일 전송에 실패하였습니다.");
		} finally {
			try {
				in.close();
				disconnect();
			} catch (IOException e) {
				e.getMessage();
			}
		}
	}

	/* FTP 접속 */
	private void connect(JSch jsch) throws Exception {
		try {
			session = jsch.getSession(userId, serverIp, port);
			session.setPassword(passwd);

			java.util.Properties config = new java.util.Properties();
			config.put("StrictHostKeyChecking", "no");
			session.setConfig(config);
			session.connect();

			channel = session.openChannel("sftp");
			channel.connect();
			channelSftp = (ChannelSftp) channel;

			logger.info("server ftp connect success - {}:{}", new Object[] {
					serverIp, port });
		} catch (Exception e) {
			logger.error("server ftp connect fail!", e);
			throw new Exception("서버 연결에 실패하였습니다.");
		}
	}

	/* FTP 접속해제 */
	private void disconnect() throws Exception {
		try {
			channelSftp.quit();
			channel.disconnect();
			session.disconnect();
		} catch (Exception e) {
			logger.error("disconnection fail!", e);
			throw new Exception("서버 연결 끊기에 실패하였습니다.");
		}
		logger.info("server ftp disconnect!");
	}

	/**
	 * FTP 서버의 디렉토리로 이동하는 기능
	 * 
	 * @param remoteFilePath
	 *            이동할 디렉토리
	 * @return
	 */
	public void changeWorkingDirectory(FTPClient ftpClient,
			String remoteFilePath) {
		try {
			if (ftpClient.changeWorkingDirectory(remoteFilePath)) {
				logger.info("ftpClient changeWorkingDirectory success - {}",
						ftpClient.printWorkingDirectory());
			} else {
				// 디렉토리가 없는 경우, 디렉토리를 만든다.
				logger.info("ftpClient makeDirectory: {}", remoteFilePath);

				String[] paths = remoteFilePath.trim().split("/");
				for (String path : paths) {
					if (StringUtils.isBlank(path))
						continue;

					// 디렉토리 변경 시도 후 없으면 생성
					if (!ftpClient.changeWorkingDirectory(path)) {
						ftpClient.makeDirectory(path);

						// 디렉토리 변경 재시도 후 없으면 예외
						if (!ftpClient.changeWorkingDirectory(path))
							throw new RuntimeException(
									"ftpClient changeWorkingDirectory fail - "
											+ path);
					}
				}

				logger.info("ftpClient changeWorkingDirectory success - {}",
						ftpClient.printWorkingDirectory());
			}

		} catch (Exception ex) {
			throw new RuntimeException(ex);
		}
	}

	/**
	 * 파일명이 포함된 전체경로를 주면 파일경로와 파일명으로 분리
	 * 
	 * @param fullpath
	 *            전체경로
	 * @return String[] - 파일경로[0], 파일명[1]
	 */
	public String[] splitPathAndName(String path, String fileSep) {

		String[] split = new String[2];
		if (path == null || "".equals(path)) {
			split[0] = "";
			split[1] = "";
		} else {
			int lastIndex = path.lastIndexOf(fileSep);
			if (lastIndex >= 0) {
				split[0] = path.substring(0, lastIndex);
				split[1] = path.substring(lastIndex + 1);
			} else {
				split[0] = "";
				split[1] = path;
			}
		}
		return split;
	}

	public List<String> getLocalFileFullPaths() {
		return localFileFullPaths;
	}

	public void addLocalFileFullPath(String localFileFullPath) {
		this.localFileFullPaths.add(localFileFullPath);
	}

	public List<String> getRemoteFileFullPaths() {
		return remoteFileFullPaths;
	}

	public void addRemoteFileFullPath(String remoteFileFullPath) {
		this.remoteFileFullPaths.add(remoteFileFullPath);
	}

	public void addUploadFile(String localFileFullPath,
			String remoteFileFullPath) {
		this.localFileFullPaths.add(localFileFullPath);
		this.remoteFileFullPaths.add(remoteFileFullPath);
	}

	public void addDownloadFile(String remoteFileFullPath,
			String localFileFullPath) {
		this.localFileFullPaths.add(localFileFullPath);
		this.remoteFileFullPaths.add(remoteFileFullPath);
	}

	private void cdDir(String dir) {
        try{
            String dirArry[] = dir.split("/");
            channelSftp.cd(rootPath);
            for(int i = 0; i < dirArry.length; i++){
                if(dirArry[i].length() > 0){
                    try{
                        channelSftp.cd(dirArry[i]);
                    }catch(Exception e1){
                        channelSftp.mkdir(dirArry[i]);
                        channelSftp.cd(dirArry[i]);
                    }
                }
            }
        }catch(SftpException e){
            e.getMessage();
        }
	}
}
