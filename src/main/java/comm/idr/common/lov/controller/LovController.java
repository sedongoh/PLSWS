package idr.common.lov.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import idr.basis.data.GridData;
import idr.common.lov.domain.Lov;
import idr.common.lov.domain.LovColumn;
import idr.common.lov.domain.LovFilter;
import idr.common.lov.domain.LovFilterParm;
import idr.common.lov.domain.LovFilterRel;
import idr.common.lov.domain.LovInputParameter;
import idr.common.lov.domain.LovSql;
import idr.common.lov.service.LovService;
import idr.extend.config.Constants;
import idr.extend.core.exception.BizException;
import idr.extend.core.mvc.BqsRequest;
import idr.extend.core.mvc.BqsResponse;
import idr.extend.util.StringUtil;
/**
 * <pre>
 * ---------------------------------------------------------------
 * 업무구분 : 공통
 * 프로그램 : LovController
 * 설    명 : 공통팝업을 위한 controller 클래스
 * 작 성 자 : BEQUS
 * 작성일자 : 2013-02-01
 * 수정이력
 * ---------------------------------------------------------------
 * 수정일          이  름    사유
 * ---------------------------------------------------------------
 * 2013-02-01    BEQUS   최초 작성 기존(SYA0104)에서 권한에러(403ERROR)
 *                       관련하여 공통화 처리
 * ---------------------------------------------------------------
 * </pre>
 * @version 1.0
 */
@Controller
@RequestMapping("/sy/common/lov/*")
public class LovController {

	/**
	 * Service 클래스 이용하기위한 변수
	 */
	@Autowired
	private LovService service;

	/**
     * <PRE>
     *  LOV
     * </PRE>
     * @param request
     * @param response
     */
	@RequestMapping("retrieveLovInfo.*")
	public void retrieveLovInfo(BqsRequest request, BqsResponse response) {
		Map<String,Object> parameter = request.getParam();
		parameter.put("sysCd", Constants.sysCd);
		List<Lov> lov =  service.retrieveLov(parameter);
		if(lov.size() < 1) {
			if(parameter.containsKey("popupSeq")){
				throw new BizException("sy.err.lov.noLov", "LOV @을(를) 찾을 수 없습니다.", new Object[]{parameter.get("popupSeq")});
			} else {
				throw new BizException("sy.err.lov.noLov", "LOV @을(를) 찾을 수 없습니다.", new Object[]{parameter.get("popupNm")});
			}

		}
		parameter.put("popupSeq", lov.get(0).getPopupSeq());
		List<LovInputParameter> params =  service.retrieveLovInputParameterList(parameter);
		List<LovColumn> columns =  service.retrieveLovColumnList(parameter);
		List<LovFilterRel> filterRels =  service.retrieveLovFilterRelList(parameter);
		List<LovFilter> filters = service.retrieveLovFilterList(parameter);
		List<LovFilterParm> filterParms = service.retrieveLovFilterParmList(parameter);
		response.setList("ds_Lov", lov);
		response.setList("ds_InputParams", params);
		response.setList("ds_Columns", columns);
		response.setList("ds_FilterRel", filterRels);
		response.setList("ds_Filter", filters, LovFilter.class);
		response.setList("ds_FilterParms", filterParms, LovFilterParm.class);
	}

	/**
	 * <PRE>
	 *  LOV
	 * </PRE>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveLovDataPeek.*")
	public void retrieveLovDataPeek(BqsRequest request, BqsResponse response){
		GridData<LovSql> mData = request.getGridData("ds_SQL", LovSql.class);
		Map<String,Object> parameter = request.getParam();
		String sqlText = mData.get(0).getSqlText();
        String deptWhere = StringUtil.getText(parameter.get("deptWhere")) ;
        String siteWhere = StringUtil.getText(parameter.get("siteWhere")) ;
        String privWhere = StringUtil.getText(parameter.get("privWhere")) ;
        if (!deptWhere.equals("")) sqlText = sqlText.replace(":deptWhere", deptWhere);
        if (!siteWhere.equals("")) sqlText = sqlText.replace(":siteWhere", siteWhere);
        if (!privWhere.equals("")) sqlText = sqlText.replace(":privWhere", privWhere);

        List<Map<String, Object>> list =  service.retrieveLovDataPeek(sqlText,parameter);
		response.setList("ds_Result", list);
	}

	/**
	 * <PRE>
	 *  LOV
	 * </PRE>
	 * @param request
	 * @param response
	 */
	@RequestMapping("retrieveLovData.*")
	public void retrieveLovData(BqsRequest request, BqsResponse response){
		GridData<LovSql> mData = request.getGridData("ds_SQL", LovSql.class);
		Map<String,Object> parameter = request.getParam();

        String sqlText = mData.get(0).getSqlText();
        String deptWhere = StringUtil.getText(parameter.get("deptWhere")) ;
        String siteWhere = StringUtil.getText(parameter.get("siteWhere")) ;
        String privWhere = StringUtil.getText(parameter.get("privWhere")) ;
        if (!deptWhere.equals("")) sqlText = sqlText.replace(":deptWhere", deptWhere);
        if (!siteWhere.equals("")) sqlText = sqlText.replace(":siteWhere", siteWhere);
        if (!privWhere.equals("")) sqlText = sqlText.replace(":privWhere", privWhere);

		List<Map<String, Object>> list =  service.retrieveLovData(sqlText,parameter);
		response.setList("ds_Result", list);
	}
}
