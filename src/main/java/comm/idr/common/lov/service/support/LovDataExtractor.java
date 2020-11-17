package idr.common.lov.service.support;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.jdbc.support.rowset.SqlRowSetMetaData;

/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통 - LOV데이타
 * 프로그램 : LovDataExtractor
 * 설 명 :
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
public class LovDataExtractor
{
	private SqlRowSetMetaData metaData_;
	private String[] propertyNames_;
	public LovDataExtractor(SqlRowSetMetaData metaData) {
		metaData_ = metaData;
		extractColumnList();
	}
	/**
	 * 컬럼 목록을 추출한다.
	 */
	private void extractColumnList() {
		int colCount = metaData_.getColumnCount();
		propertyNames_ = new String[colCount];
		for(int i = 0 ; i < colCount ; i ++ ){
			String columnName = metaData_.getColumnName(i + 1);
			propertyNames_[i] = toPropertyName(columnName);
		}
	}
	/**
	 * LOV peek 에 사용될 함수로 SQL 실행결과의 행을 최대 maxRows개를 리턴한다.
	 * @param rowSet
	 * @param maxRows
	 * @return
	 */
	public List<Map<String, Object>> extractRows(SqlRowSet rowSet,int maxRows) {
		ArrayList<Map<String, Object>> rows = new ArrayList<Map<String, Object>>();
		int cnt = 0;
		while(cnt < maxRows && rowSet.next()) {
			HashMap<String,Object> row = new HashMap<String,Object>(propertyNames_.length);
			for(int i = 0 ; i < propertyNames_.length ; i ++ ) {
				row.put(this.propertyNames_[i], rowSet.getString(i + 1));
			}
			rows.add(row);
			cnt ++;
		}

		return rows;
	}
	/**
	 * 낙타표기법으로 변환
	 * @param columnName
	 * @return
	 */
	public static String toPropertyName(String columnName)
	{
		StringBuffer sb = new StringBuffer();
		int len = columnName.length();
		int lastUnderBar = -2;
		for(int i = 0 ; i < len ; i ++)
		{
			String s = columnName.substring(i, i +1);
			if(s.equals("_"))
			{
				lastUnderBar = i;
			}
			else
			{
				if(i == lastUnderBar + 1)
				{
					sb.append(s.toUpperCase());
				}
				else
				{
					sb.append(s.toLowerCase());
				}
			}
		}
		return sb.toString();
	}

}
