package idr.common.menu.service.support;

import java.util.List;
import java.util.Map;
import java.util.Observable;

public interface MenuFactory {

	// 메뉴 조회
	public void findMenuInfo(String aJavaLoclCd);

	/**
	 * 입력된 aLoclCd에 해당하는 menu 목록을 반환한다.
	 *
	 * @param rslt
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> get(String aLoclCd);

    /**
     * 입력된 aLoclCd에 해당하는 mDisabledMenu 목록을 반환한다.
     *
     * @param rslt
     * @return List<Map<String, Object>>
     */
	public List<Map<String, Object>> getDisabled(String aLoclCd);

	/**
	 * 입력된 aLoclCd에 해당하는 menu르 반환한다.
	 *
	 * @param rslt
	 * @return List<Map<String, Object>>
	 */
	public Map getMenuInfo(String aLoclCd, String aMenuId);
	
    /**
     * 입력된 aLoclCd에 해당하는 menu르 반환한다.
     *
     * @param rslt
     * @return List<Map<String, Object>>
     */
    public Map getMenuInfoByCode(String aLoclCd, String aMenuCd);	

	/**
	 * MenuFactory에서 사용하는 Map을 초기화한다.
	 */
	public void refresh();

	/**
	 * <PRE>
	 * </PRE>
	 *
	 * @param o
	 * @param arg
	 * @see java.util.Observer#update(java.util.Observable, java.lang.Object)
	 */
	public void update(Observable o, Object arg);

	/**
	 * Menu Navigation 관련 정보 조회
	 *
	 * @param input[menuCd]
	 * @return
	 * @throws Exception
	 */
	public List<Map<String, Object>> menuNavigationList(Map inputData) throws Exception;

	public String getMenuId(String menuCd);

	public String getMenuCd(String menuId);

	public String getMenuNm(String menuCd);

}
