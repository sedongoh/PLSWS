package idr.common.lov.service.support;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

import idr.common.lov.domain.Lov;
import idr.common.lov.domain.LovFilter;
import idr.common.lov.domain.LovFilterParm;
import idr.common.lov.domain.LovInputParameter;


/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통 - LOV데이타
 * 프로그램 : LovInputParameterGenerator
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
public class LovInputParameterGenerator
{
	private NamedArgQueryParser parser_;
	public LovInputParameterGenerator()
	{
		parser_ = new NamedArgQueryParser();
	}
	/**
	 * parser에서 LovInputParameter를 추출한다.
	 * @param lov
	 * @param parser
	 * @return
	 */
	public List<LovInputParameter> extractInputParameterFromParser(Lov lov) {
		parser_.parse(lov.getQuryCont());
		List<LovInputParameter> ret = new ArrayList<LovInputParameter>();
		String[] args = uniqueStrings(parser_.getArgs());
		for(int i = 0 ; i < args.length ; i ++) {
			LovInputParameter param = new LovInputParameter();
			param.setPopupSeq(lov.getPopupSeq());
			param.setInputParmSeq((i + 1)+"");
			param.setOutSeq((i + 1)+"");
			param.setParmNm(args[i]);
			param.setParmTpCd("STRING");
			param.setSessVarUseYn("false");
			ret.add(param);
		}
		return ret;
	}
	/**
	 * 문자열 배열의 unique를 구한다.
	 * @param s
	 * @return
	 */
	private String[] uniqueStrings(String s[]){
		HashMap<String,String> map = new HashMap<String,String>();
		ArrayList<String> list = new ArrayList<String>();
		if(s == null) return s;
		for(int i = 0 ; i < s.length ; i ++ ) {
			if(!map.containsKey(s[i])) {
				map.put(s[i],s[i]);
				list.add(s[i]);
			}
		}
		String [] ret = new String [list.size()];
		list.toArray(ret);
		return ret;
	}
	/**
	 * parser에서 LovFilterInputParameter를 추출한다.
	 * @param lov
	 * @param parser
	 * @return
	 */
	public List<LovFilterParm> extractFilterInputParameterFromParser(LovFilter lovFilter) {
		parser_.parse(lovFilter.getQuryCont());
		List<LovFilterParm> ret = new ArrayList<LovFilterParm>();
		String[] args = uniqueStrings(parser_.getArgs());
		for(int i = 0 ; i < args.length ; i ++) {
			LovFilterParm param = new LovFilterParm();
			param.setPopupSeq(lovFilter.getPopupSeq());
			param.setFiltrSeq(lovFilter.getFiltrSeq());
			param.setFiltrParmSeq((i + 1)+"");
			param.setOutSeq((i + 1)+"");
			param.setFiltrParmNm(args[i]);
			ret.add(param);
		}
		return ret;
	}

}
