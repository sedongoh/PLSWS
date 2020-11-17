package idr.common.lov.service.support;

import java.sql.Types;
import java.util.ArrayList;

import org.springframework.jdbc.support.rowset.SqlRowSetMetaData;

import idr.common.lov.domain.Lov;
import idr.common.lov.domain.LovColumn;



/**
 * <pre>
 * --------------------------------------------------------------
 * 업무구분 : 공통 - LOV컬럼
 * 프로그램 : LovColumnListGenerator
 * 설 명 : LOV 컬럼을 메타 정보에서 추출하는 기능을 한다.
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
public class LovColumnListGenerator
{
	private Lov lov_;
	private SqlRowSetMetaData metaData_;
	public LovColumnListGenerator(Lov lov,SqlRowSetMetaData metaData) {
		this.lov_ = lov;
		this.metaData_ = metaData;
	}
	/**
	 * 메타정보를 사용하여 컬럼목록을 생성
	 * @param lov_
	 * @return
	 */
	public ArrayList<LovColumn> generateColumnList() {

		int colCount = metaData_.getColumnCount();

		ArrayList<LovColumn> columns = new ArrayList<LovColumn>();
		for(int i = 0 ; i < colCount ; i ++ ){
			LovColumn column = new LovColumn();
			column.setPopupSeq(lov_.getPopupSeq());
			column.setClmnSeq((i + 1)+"");
			column.setOutSeq((i + 1)+"");
			column.setClmnNm(LovDataExtractor.toPropertyName(metaData_.getColumnName(i + 1)));
			column.setClmnTitle(metaData_.getColumnLabel(i + 1));
			column.setClmnWidth( getColumnDisplaySize(metaData_,i + 1));
			column.setArrayCd(getColumnAlign(metaData_.getColumnType(i + 1)));
			column.setOutForm(getDefaultOutForm(metaData_.getColumnType(i + 1)));
			column.setScrnOutYn("true");
			columns.add(column);
		}
		return columns;
	}
	/**
	 * 컬럼 사이즈
	 * @param metaData
	 * @param colIndex
	 * @return
	 */
	private String getColumnDisplaySize(SqlRowSetMetaData metaData,int colIndex){
		int typ = metaData.getColumnType(colIndex);
		switch(typ) {
		case	Types.BIT:
		case	Types.TINYINT:
		case	Types.SMALLINT:
		case	Types.INTEGER:
		case	Types.BIGINT:
		case	Types.FLOAT:
		case	Types.REAL:
		case	Types.DOUBLE:
		case	Types.NUMERIC:
		case	Types.DECIMAL:
			return getNumberColumnDisplaySize(metaData,colIndex);

		case	Types.DATE:
		case	Types.TIME:
		case	Types.TIMESTAMP:
			return getDateColumnDisplaySize(metaData,colIndex);
		default:
			return getStringColumnDisplaySize(metaData,colIndex);
		}
	}
	/**
	 * 숫자 컬럼 사이즈
	 * @param metaData
	 * @param colIndex
	 * @return
	 */
	private String getNumberColumnDisplaySize(SqlRowSetMetaData metaData,int colIndex){
		return (limitMazSize(metaData.getColumnDisplaySize(colIndex)) * 8) +"";
	}
	/**
	 * 날짜 컬럼 사이즈
	 * @param metaData
	 * @param colIndex
	 * @return
	 */
	private String getDateColumnDisplaySize(SqlRowSetMetaData metaData,int colIndex){
		return (8*10)+"";
	}
	/**
	 * 문자열 컬럼 사이즈
	 * @param metaData
	 * @param colIndex
	 * @return
	 */
	private String getStringColumnDisplaySize(SqlRowSetMetaData metaData,int colIndex){

		return (limitMazSize(metaData.getColumnDisplaySize(colIndex)) * 8) +"";
	}
	/**
	 * 최대길이
	 * @param metaData_
	 * @param colIndex
	 * @return
	 */
	private int limitMazSize(int sz) {
		return sz > 40 ? 40 : sz;
	}

	/**
	 * 컬럼의 정렬 결정
	 * @param typ
	 * @return
	 */
	private String getColumnAlign(int typ){
		switch(typ) {
		case	Types.BIT:
		case	Types.TINYINT:
		case	Types.SMALLINT:
		case	Types.INTEGER:
		case	Types.BIGINT:
		case	Types.FLOAT:
		case	Types.REAL:
		case	Types.DOUBLE:
		case	Types.NUMERIC:
		case	Types.DECIMAL:
			return "RIGHT";

		case	Types.DATE:
		case	Types.TIME:
		case	Types.TIMESTAMP:
			return "CENTER";
		default:
			return "LEFT";
		}
	}
	/**
	 * 컬럼의 표시형식 결정
	 * @param typ
	 * @return
	 */
	private String getDefaultOutForm(int typ){
		switch(typ) {
		case	Types.BIT:
		case	Types.TINYINT:
		case	Types.SMALLINT:
		case	Types.INTEGER:
		case	Types.BIGINT:
		case	Types.FLOAT:
		case	Types.REAL:
		case	Types.DOUBLE:
		case	Types.NUMERIC:
		case	Types.DECIMAL:
			return "#,##0";

		case	Types.DATE:
		case	Types.TIME:
		case	Types.TIMESTAMP:
			return "yyyy-MM-dd";
		default:
			return "";
		}
	}
}
