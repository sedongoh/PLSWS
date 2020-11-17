package idr.extend.iam.authentication;

import java.util.Map;

public interface AuthCrypt {
	Map<String, Object> createRSAKey(Map<String, Object> output);
	String decryptRsaValue(String securedValue);
}
