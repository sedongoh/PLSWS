package idr.common.utils;

import java.util.Locale;

public class DateUtil extends idr.extend.util.DateUtil {

	  public static String getCurrentDateString(String pattern, Locale locale)
	  {
	    return convertToString(getCurrentTimeStamp(), pattern, locale);
	  }

	  public static String getCurrentDateString(String pattern)
	  {
	    return convertToString(getCurrentTimeStamp(), pattern, Locale.ENGLISH);
	  }
}
