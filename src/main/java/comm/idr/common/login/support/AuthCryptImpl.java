package idr.common.login.support;

import java.security.KeyFactory;
import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.PrivateKey;
import java.security.PublicKey;
import java.security.spec.RSAPublicKeySpec;
import java.util.Map;

import javax.crypto.Cipher;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.springframework.stereotype.Component;

import idr.extend.core.mvc.context.WebContext;
import idr.extend.iam.authentication.AuthCrypt;

public class AuthCryptImpl implements AuthCrypt {

    /**
     * RSA Key 생성  -- 사용되었음
     */
	@Override
    public Map<String, Object> createRSAKey(Map<String, Object> output){
        try{
            // 암호화
            KeyPairGenerator generator = KeyPairGenerator.getInstance("RSA");
            generator.initialize(512);
            KeyPair keyPair = generator.genKeyPair();
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");
            PublicKey publicKey = keyPair.getPublic();
            PrivateKey privateKey = keyPair.getPrivate();
            HttpServletRequest req = WebContext.getRequest();
            HttpSession session = req.getSession();
            // 세션에 공개키의 문자열을 키로하여 개인키를 저장한다.
            session.setAttribute("__rsaPrivateKey__", privateKey);
            // 공개키를 문자열로 변환하여 JavaScript RSA 라이브러리 넘겨준다.
            RSAPublicKeySpec publicSpec = (RSAPublicKeySpec)keyFactory.getKeySpec(publicKey, RSAPublicKeySpec.class);
            String publicKeyModulus = publicSpec.getModulus().toString(16);
            String publicKeyExponent = publicSpec.getPublicExponent().toString(16);
            output.put("publicKeyModulus", publicKeyModulus);
            output.put("publicKeyExponent", publicKeyExponent);
            req.setAttribute("publicKeyModulus", publicKeyModulus);
            req.setAttribute("publicKeyExponent", publicKeyExponent);
        }catch(Exception e){
            e.printStackTrace();
        }
        return output;
    }

	@Override
    public String decryptRsaValue(String securedValue) {

        String decryptedValue = "";

        //System.out.println("will decrypt : " + securedValue);
        HttpServletRequest req = WebContext.getRequest();
        HttpSession session = req.getSession();

        PrivateKey privateKey = (PrivateKey)session.getAttribute("__rsaPrivateKey__");

        try {
            Cipher cipher = Cipher.getInstance("RSA");
            byte[] encryptedBytes = hexToByteArray(securedValue);
            cipher.init(Cipher.DECRYPT_MODE, privateKey);
            byte[] decryptedBytes = cipher.doFinal(encryptedBytes);
            decryptedValue = new String(decryptedBytes, "utf-8"); // 臾몄옄 �씤肄붾뵫 二쇱쓽.
        } catch(Exception e) {
            e.getMessage();
        }

        return decryptedValue;
    }
    public static byte[] hexToByteArray(String hex) {
        if (hex == null || hex.length() % 2 != 0) {
            return new byte[]{};
        }

        byte[] bytes = new byte[hex.length() / 2];
        for (int i = 0; i < hex.length(); i += 2) {
            byte value = (byte)Integer.parseInt(hex.substring(i, i + 2), 16);
            bytes[(int) Math.floor(i / 2)] = value;
        }
        return bytes;
    }

}
