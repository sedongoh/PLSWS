package idr.common.lov.service.support;

import java.util.ArrayList;
import java.util.List;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통 - LOV데이타
 * 프로그램 : NamedArgQueryParser
 * 설 명 : Lov SQL에서 인자를 추출하는 파서이다.
 * 작 성 자 :
 * 작성일자 :
 * 수정이력
 * --------------------------------------------------------------
 * 수정일                          이 름          사유
 * --------------------------------------------------------------
 *
 * --------------------------------------------------------------
 * </pre>
 * @version 1.0
 *
 */
public class NamedArgQueryParser {
	private String sql_;
	private String[] args_;
	public String[] getArgs() {
		return args_;
	}
	public NamedArgQueryParser()
	{
		args_ = new String[0];
		sql_ = null;
	}
	public String getParsedSql() { return this.sql_ ;}
	public int getArgCount() { return this.args_.length ; }
	public String getArgName(int index){ return (String)this.args_[index];}
	public void parse(String sql)
	{
		List<String> args = new ArrayList<String>();
		if(sql == null) return ;
		StringBuffer sb = new StringBuffer();
		int length = sql.length();
		int position = -1;
		while(true)
		{
			position ++;
			if(position >= length) break;
			char c = sql.charAt(position);
			if(c == '\'')
			{
				position = parseSingleQuote(sql, sb, length, position, c);
			}
			else if( c== '\"')
			{
				position = parseDoubleQuote(sql, sb, length, position, c);
			}
			else if( c== '/')
			{
				position = parseSlash(sql, sb, length, position, c);
			}
			else if( c== '-')
			{
				position = parseHipen(sql, sb, length, position, c);
			}
			else if( c== ':')
			{
				position = parseColon(sql, sb, length, position, args);
			}
			else
			{
				sb.append(c);
			}
		}
		this.sql_ = sb.toString();
		args_ = new String[args.size()];
		args.toArray(args_);
	}
	private int parseColon(String sql, StringBuffer sb, int length, int position, List<String> args) {
		StringBuffer sbName = new StringBuffer();
		while(true)
		{
			position ++;
			if(position >= length) break;
			char look = sql.charAt(position);
			if("`~!@$%^&*()+|\\=-{}[]:;\"\'<>?,./ \t\r\n".indexOf(look) >= 0)
			{
				position --;
				break;
			}
			else
			{
				sbName.append(look);
			}
		}
		sb.append(" ? ");
		args.add(sbName.toString());
		return position;
	}
	private int parseHipen(String sql, StringBuffer sb, int length, int position, char c) {
		sb.append(c);
		position ++;
		if(position >= length) return position;
		char look = sql.charAt(position);
		if(look != '-')
		{
			position --;
			return position;
		}
		sb.append(look);
		while(true)
		{
			position ++;
			if(position >= length) break;
			look = sql.charAt(position);
			sb.append(look);
			if(look == '\r' || look == '\n')
			{
				break;
			}
		}
		return position;
	}
	private int parseSlash(String sql, StringBuffer sb, int length, int position, char c) {
		sb.append(c);
		position ++;
		if(position >= length) return position;
		char look = sql.charAt(position);
		if(look != '*')
		{
			position --;
			return position;
		}
		sb.append(look);
		while(true)
		{
			position ++;
			if(position >= length) break;
			look = sql.charAt(position);
			sb.append(look);
			if(look == '*')
			{
				position ++;
				if(position >= length) break;
				char nextLook = sql.charAt(position);
				if(nextLook == '/')
				{
					sb.append(nextLook);
					break;
				}
				position --;
			}
		}
		return position;
	}
	private int parseDoubleQuote(String sql, StringBuffer sb, int length, int position, char c) {
		sb.append(c);
		while(true)
		{
			position ++;
			if(position >= length) break;
			char look = sql.charAt(position);
			sb.append(look);
			if(look == '\"')
			{
				break;
			}
		}
		return position;
	}
	private int parseSingleQuote(String sql, StringBuffer sb, int length, int position, char c) {
		sb.append(c);
		while(true)
		{
			position ++;
			if(position >= length) break;
			char look = sql.charAt(position);
			sb.append(look);
			if(look == '\'')
			{
				position ++;
				if(position >= length) break;
				char nextLook = sql.charAt(position);
				sb.append(nextLook);
				if(nextLook != '\'')
				{
					break;
				}
			}
		}
		return position;
	}

}
