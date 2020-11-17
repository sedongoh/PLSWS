package idr.common.utils;


/**
 * <pre>
 * ---------------------------------------------------------------
 * System Class :
 * Program Name : SqlInjectionUtil
 * Description : 데이터베이스 조회시 입력 파라미터의 sql injection 을 막기위해
 *           파라미터 값 필터 하여 exception 리턴
 * Author : 홍두희
 * Created Date : 2012-12-05
 * History
 * ---------------------------------------------------------------
 * Updated Date          Name    Reason
 * ---------------------------------------------------------------
 * 2011-12-07             최초 작성
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
public class SqlInjectionUtil {

    public static void checkInjectionString(Object parameter){
        //final String regex = ".*(--|%[a-zA-z_0-9\\w\\W]|[a-zA-z_0-9\\w\\W]%|^%|%$).*";
    	final String regex = ".*(--).*";
    	return;
/*        if(parameter == null)
            return;
        try{
            if(parameter instanceof java.util.HashMap){
                String paramVal = "";
                Set<?> dataKeySet = ((HashMap<?, ?>)parameter).keySet();
                Iterator<?> dataIterator = dataKeySet.iterator();
                while(dataIterator.hasNext()){
                    String dataKey = dataIterator.next().toString();
                    try{
                        paramVal = StringUtil.getText((((HashMap<?, ?>)parameter)).get(dataKey));
                    }catch(Exception castEx){
                        continue;
                    }
                    if(paramVal.matches(regex)){
                        throw new BizException("ad.err.illegalInputString");
                    }
                }
            }else if(parameter instanceof String){
                if(parameter.toString().matches(regex)){
                    throw new BizException("ad.err.illegalInputString");
                }
            }else{
                BeanInfo beanInfo = Introspector.getBeanInfo(parameter.getClass());
                PropertyDescriptor[] props = beanInfo.getPropertyDescriptors();
                String objVal = "";
                for(PropertyDescriptor prop : props){
                    if(prop.getName().equals("class")){
                        continue;
                    }
                    Object obj = prop.getReadMethod().invoke(parameter, (Object[])null);
                    if(obj instanceof String){
                        objVal = (String)prop.getReadMethod().invoke(parameter, (Object[])null);
                        if(objVal.matches(regex)){
                            throw new BizException("ad.err.illegalInputString");
                        }
                    }
                }
            }
        }catch(Exception e){
            throw new BizException(e.getMessage());
        }*/
    }
}
