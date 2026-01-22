if(Array.prototype.remove == undefined){
	Array.prototype.remove = function(from, to) {	//배열의 요소 삭제
		var rest = this.slice((to || from) + 1 || this.length);
		this.length = from < 0 ? this.length + from : from;
		return this.push.apply(this, rest);
	};
}

var DataSet = {};	// 데이터셋
DataSet.DataSetStatus = { // 데이터셋Row의 상태
	"NORMAL" : "NORMAL",
	"INSERT" : "INSERT",
	"UPDATE" : "UPDATE",
	"DELETE" : "DELETE"
};

DataSet.DataType = {};	// 데이터타입 -- 향후 추가
DataSet.DataSetRow = {};	// 데이터 Row
//DataSet.DataSetColumns = {}; //데이터 Column 향후 사용여부 고려


/**
 * @class 데이터셋
 * @param JSONArray<JSONObject>
 * @returns this{DataSet}
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */

DataSet = function(columns, list) {	// 데이터셋
	this.log = alert; //로그를 찍을 대상을 지정함
	this._filter = null; // 필터할 함수를 담음.
	// this._column 컬럼정보 사용여부 고려
    this._rows = [];	// 실제 데이터 Rows
    this._deleteRow = [];	// 삭제된 데이터 Rows
    this._view = [];	// 바이딩 혹은 필터에 의해 보여질 가상 데이터 Row
	this._columns = new DataSet.DataSetColumns();
	this._pos = -1;
	this._binder = new DataSet.Bind(this);
	this.option = {
		/*enableEvents : true,
		canRowChange : null,
		onRowChanged : null,
		canCellChange : null,
		onCellChanged : null,
		canChangeValue : null,
		onAddRow : null,
		canRemoveRow : null,
		onRowChange : null,
		canRowChange : null*/
	};	// 향후 이벤트 혹은 다양한 옵션을 지정할수 있게 처리

	this.isSetAllData = false;

	if(typeof(columns) != "undefined"){
		if(columns instanceof Array && typeof(columns[0]) == "string"){
			this._columns = new DataSet.DataSetColumns(columns);
			if(typeof(list) != "undefined"){
				this.setAllData(list);
			}
		}else if(columns instanceof Array && typeof(columns[0]) == "object"){
			this.setAllData(columns);
		}
	}

	/*if(this.view().length > -1)
		this._pos = 0;*/
};

DataSet.prototype.setOption = function(option) {
	this.option = $.extend(this.option, option)
};

/**
 * 데이터셋에 Position을 설정함.
 * @param pos<int>
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.setPosition = function(pos, isMove, owner) {
	var option = this.option
	isMove = typeof(isMove) == "undefined" ? false : isMove;
	if(this._pos == pos && !isMove)
		return;

	this._pos = pos;
	this._binder.posDrow(pos, undefined, undefined, owner);
};

/**
 * 데이터셋에 Position을 출력함.
 * @return pos<int>
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.getPosition = function() {
	return this._pos;
};

/**
 * JSONArray 객체를 데이터셋에 임포트함.
 * @param Array<Object>
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.setAllData = function(list, pos) {
	var startTime = (new Date()).getTime();
	if(typeof(pos) == "undefined" ) pos = -1;

	this.clear( (pos < 0) );
	if(list == null) {
		return;
	}

	this.isSetAllData = true;

	var dataSetRow = null;
	for ( var i = 0; i < list.length; i++) {
		this.add(list[i]);

		this._rows[i].apply();
	}

	this.isSetAllData = false;
	//try{//console.log("Set All Data Time : " + ((new Date()).getTime() - startTime));}catch(e){}

	this._filtering(true);
	this.setPosition(pos, true);
};

/**
 * JSONObject 객체를 받아 마지막 Row 다음에 Row를 추가함
 * @param obj(Object)
 * @returns index(int)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.add = DataSet.prototype.addRow = function(obj) {

	var index = this._view.length;
	this.insert(index, obj||{});

	return index;
};

/**
 * JSONObject 객체를 받아 임의의 지정된 위치에 Row를 추가함
 * @param obj(Object)
 * @returns index(int)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.insert =DataSet.prototype.insertRow =  function(index, obj) {
	var dataSetRow = (typeof (obj) != "undefined") ? new DataSet.DataSetRow(obj, this) : new DataSet.DataSetRow(this);
	var privDataSetRow;
	dataSetRow.setStatus("INSERT");

	if (index > this._view.length) {
		log("범위를 초과하였음.");
		return -1;
	}
	if(index < this._view.length){
		this._view.splice(index, 0, dataSetRow);
		privDataSetRow = this._view[index-1];
		var privIndex = -1;
		for(var i = 0 ; i < this._rows.length ; i++){
			if(privDataSetRow == this._rows[i]){
				privIndex = i;
				break;
			}
		}

		this._rows.splice((privIndex+1), 0, dataSetRow);
	}else{
		this._view.push(dataSetRow);
		this._rows.push(dataSetRow);
	}

	if(!this.isSetAllData){
		this._binder.posAdd(index, dataSetRow, privDataSetRow);
		this.setPosition(index, true);
	}

	return index;
};

/**
 * index를 받아 해당 데이터 로우를 삭제함.
 * (기존에 존재한 Row는 상태값을 DELETE로 변경후 deleteRow에 삽입하고, add된 데이터로우는 그냥 소멸시킴)
 * @param index(int)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.remove = DataSet.prototype.deleteRow = function(index, isMove) {
	var dataSetRow = null;
	var rowIndex = -1;
	isMove = typeof(isMove) == "undefined"?true:isMove;

	if(index instanceof DataSet.DataSetRow){
		dataSetRow = index;
		for(var i = 0 ; i < this._view.length ; i++){
			if(this._view[i] == dataSetRow){
				index = i;
				break;
			}
		}
	}else{
		dataSetRow = this._view[index];
	}

	if(dataSetRow == null || dataSetRow instanceof DataSet.GroupingRow)
		return;

	for(var i = 0 ; i < this._rows.length ; i++){
		if(this._rows[i] == dataSetRow){
			rowIndex = i;
			break;
		}
	}

	if (dataSetRow.getStatus() != "INSERT") {
		dataSetRow.remove();
		this._deleteRow.push(dataSetRow);
	}

	this._rows.remove(rowIndex, rowIndex);
	this._view.remove(index, index);
	if(rowIndex < 0)
		return;
	this._binder.posDel(index, dataSetRow);
	this._pos = this._pos < 1 ? 0 : index;


	/*if(this._pos == 0 && this._view.length > 0)
		this._pos = 1;*/

	if(isMove)
		this.setPosition(this._pos - 1, true);
};

/**
 * 모든 데이터를 제거하고 데이터셋을 초기화함.
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.clear = DataSet.prototype.clearData = function(isPos) {
	isPos = typeof(isPos) == "undefined" ? true: isPos;
	this._filter = null;
    this._rows = [];
    this._deleteRow = [];
    this._view = [];

	if(isPos){
		this._pos = -1;
		this._binder.drow();
	}
};

/**
 * 특정 Row의 Column의 데이터를 변경함
 * @param index(int)
 * @param key(string)
 * @param value(object)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.set = DataSet.prototype.setColumn = function(index, key, value, owner) {
	if(!this._columns.isColumn(key)) // 컬럼이 정의되지 않았거나 컬럼에 해당 키가 존재하지 않을경우
		return;

	var isChanged = (value != this.view()[index].get(key));

	try{
		this.view()[index].set(key, value);
		if(isChanged) this._binder.posDrow(index, key, value, owner);
	}catch(e){

	}
};

/**
 * 특정 Row의 위치를 이동시킴.
 * @param from(int)
 * @param to(int)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.move = function(from, to) {
	var fromViewRow = this.view()[from];
	var toViewRow = this.view()[to];
	var fromIndex = null;
	var toIndex = null;
	var rows = this._rows;
	var rowsMinus = rows.length - 1 ;
    if (to == -1 || (to >  rowsMinus)) return ;

	for(var i = 0 ; i < rows.length ; i++){
		if(fromViewRow == null || toViewRow == null)
			break;

		if(fromViewRow == rows[i])
			fromIndex = i;
		else if(toViewRow == rows[i])
			toIndex = i;
	}
	this._move(this.view(), from, to);
	this._move(rows, fromIndex, toIndex);
	this._binder.drow();
	this.setPosition(to, true);
};

/**
 * 특정 Row의 위치를 이동시킴.
 * @param arr(Array)
 * @param from(int)
 * @param to(int)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype._move = function(arr,form, to) {
	var temp = arr[form];
	arr[form] = arr[to];
	arr[to] = temp;
};

/**
 * 특정 Row의 Column의 데이터를 출력함
 * @param index(int)
 * @param key(string)
 * @returns Dataset.DataSetRow
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.get = DataSet.prototype.getColumn = function(index, key) {

	if(typeof(index) == "undefined" || index < 0 || index >= this.view().length)
		throw "잘못된 Index입니다.";

	if (typeof (key) == "undefined")
		return this.view()[index].get();

	if(!this._columns.isColumn(key)) // 컬럼이 정의되지 않았거나 컬럼에 해당 키가 존재하지 않을경우
		throw "존재하지 않은 컬럽" + key + "입니다.";

	return this.view()[index].get(key);
};
DataSet.prototype.getStatus = function(index) {
	if(typeof(index) == "undefined" || index < 0 || index >= this.view().length)
		throw "잘못된 Index입니다.";

	return this.view()[index].getStatus();
};

DataSet.prototype.setStatus = function(index, status) {
	this.view()[index]._rowStatus = status ;
};
DataSet.prototype.isUpdate = function() {
	for(var i = 0 ; i < this._rows.length ; i++){
		if(this._rows[i].getStatus() != "NORMAL")
			return true;
	}
	if(this._deleteRow.length > 0 )
		return true;

	return false;
};

/**
 * 특정 Row의 Column의 데이터를 출력함
 * @param index(int)
 * @param key(string)
 * @returns Dataset.DataSetRow
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.clone = function(index) {
	if(typeof(index) == "undefined" || index < 0 || index >= this.view().length)
		throw "잘못된 Index입니다.";

	if (typeof (key) == "undefined")
		return this.view()[index].clone();
	return null;
};

/**
 * 특정 Row의 Column의 오리지널 데이터를 출력함
 * @param index(int)
 * @param key(string)
 * @returns Dataset.DataSetRow
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.getOrg = function(index, key) {
	if (typeof (key) == "undefined")
		return this.view()[index].getOrg();

	if(!this._columns.isColumn(key)) // 컬럼이 정의되지 않았거나 컬럼에 해당 키가 존재하지 않을경우
		throw "존재하지 않은 컬럽입니다.";

	return this.view()[index].getOrg(key);
};

/**
 * 생존해 있는 모든 데이터를 복사하여 출력함.
 * @returns rows(JSONArray)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.getAll = function() {
    var rows = [];
	for ( var i = 0; i < this._rows.length; i++) {
		rows.push(DataSet.Util.objectClone(this._rows[i].get()));
	}
	return rows;
};

/**
 * 필터링된 모든 데이터를 복사하여 출력함.
 * @returns rows(JSONArray)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.getViewAll = function(isDataRow) {
    var rows = [];
	for ( var i = 0; i < this._view.length; i++) {
		var row = DataSet.Util.objectClone(this._view[i].get());
		if(isDataRow)row["_dataSetRow"] = this._view[i];
		rows.push(row);
	}
	return rows;
};

/**
 * 모든 오리지널 데이터를 복사하여 출력함.
 * @returns rows(JSONArray)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.getOrgAll = function() {
    var rows = [];
	for ( var i = 0; i < this._rows.length; i++) {
		rows.push(DataSet.Util.objectClone(this._rows[i].getOrg()));
	}
	for ( var i = 0; i < this._deleteRow.length; i++) {
		rows.push(DataSet.Util.objectClone(this._deleteRow[i].getOrg()));
	}
	return rows;
};

/**
 * 서버에 전송할때 사용할 데이터를 출력함
 * 		- type이 없을 경우 생존해 있는 모든 데이터를 NORMAL로 출력함.
 * 		- type이 "U"인 경우 현재 데이터 상태를 출력함.
 * @param type(string)
 * @returns rows(JSONArray)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.getAllData = function(type) {
    var rows = [];
    var orgRows = [];
    var status = [];
	var rsl = {
		data : rows,
		orgData : orgRows,
		rowStatus : status
	};

	(function(that){
		if (typeof (type) == "undefined" || type == "" || type == "N") {
			for ( var i = 0; i < that._rows.length; i++) {
				var row = DataSet.Util.objectClone(that._rows[i].getCurrentData());
				row["rowStatus"] = "NORMAL";
				rows.push(row);
				//status.push("NORMAL");
			}
		} else if (type.toUpperCase() == "U" ) {
			for ( var i = 0; i < that._deleteRow.length; i++) {
				var row = DataSet.Util.objectClone(that._deleteRow[i].getOrg());
				row["rowStatus"] = "DELETE";
				rows.push(row);
			}
			for ( var i = 0; i < that._rows.length; i++) {
				if (that._rows[i].getStatus() == "NORMAL" && type == "U")
					continue;

				var row = DataSet.Util.objectClone(that._rows[i].getCurrentData());
				row["rowStatus"] = that._rows[i].getStatus();
				if(row["rowStatus"] == "UPDATE")
					row["jsOrignRowData"] = DataSet.Util.objectClone(that._rows[i].getOrg());
				rows.push(row);
			}
		} else if (type.toUpperCase() == "A") {
			for ( var i = 0; i < that._deleteRow.length; i++) {
				var row = DataSet.Util.objectClone(that._deleteRow[i].getOrg());
				row["rowStatus"] = "DELETE";
				rows.push(row);
			}
			for ( var i = 0; i < that._rows.length; i++) {
				if (that._rows[i].getStatus() == "NORMAL") {
					var row = DataSet.Util.objectClone(that._rows[i].getCurrentData());
					row["rowStatus"] = "NORMAL";
				}

				var row = DataSet.Util.objectClone(that._rows[i].getCurrentData());
				row["rowStatus"] = that._rows[i].getStatus();
				if(row["rowStatus"] == "UPDATE") {
					row["jsOrignRowData"] = DataSet.Util.objectClone(that._rows[i].getOrg());
				}
				rows.push(row);
			}
		}
	})(this);
	return rows;
};

DataSet.prototype.saveAs = function(fileType, fileName, dataType) {
	var rows = this.getAll();
	var fileName = typeof(fileName) == "undefined" ? "noname" : fileName;
	var cols = this._columns.getColumns();

	if(cols == null){
		var i = 0;
		var firstData = this._rows[0].get();
        cols = [];
		for(var key in firstData){
			cols[i++] = key;
		}
	}


	if(typeof (fileType) == "undefined" || fileType == "excel"){
        var str = '';
        var line = '';

        for (var index = 0 ; index < cols.length ; index++) {
        	var col = cols[index];

        	col = typeof(col) == "undefined" ? "" : col ;
        	col = col.indexOf(",") > 0 ? "\"" + col + "\"" : col;

            if (index > 0) line += ',';

            line += col;
        }

        str += line + '\r\n';

        for (var i = 0; i < rows.length; i++) {
        	line = '';
	        for (var index = 0 ; index < cols.length ; index++) {
	        	var col = cols[index];
	        	var val = rows[i][col];

	        	val = typeof(val) == "undefined" ? "" : val ;
	        	if(typeof(val) == "string" )
	        		val = val.indexOf(",") > 0 ? "\"" + val + "\"" : val;

	            if (index > 0) line += ',';

	            line += val;
	        }

	        str += line + '\r\n';
        }

        saveAsCSV(str, fileName);
	}
};

/**
 * 데이터를 처음 상태로 되돌림.
 * -- 주의사항 : 데이터의 처음 위치를 보장하진 않음.
 * -- 향후 상황에 따라 Array를 이용하여 위치정보를 담아두는 로직으로 변경하여 위치보장 가능함.
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.reset = function() {
	if(this._deleteRow.length > 0){
		this._rows = this._rows.concat(this._deleteRow);
        this._deleteRow = [];
	}

	for(var i = this._rows.length-1 ; i >= 0 ; i--){
		if(this._rows[i].getStatus() == "INSERT"){
			this._rows.remove(i, i);
		}else if(this._rows[i].getStatus() == "UPDATE"){
			this._rows[i].reset();
		}
	}
	this._filtering(true);
};

/**
 * Filtering 될 callBack 함수를 지정함.
 * @param filter(function)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.filter = function(filter) {
	this._filter = typeof(filter) == "undefined" || filter == "" ? null : filter;

	this._filtering();
};

/**
 * CallBack 함수에 의해 데이터가 Filtering 됨.
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype._filtering = function(isLoad) {
	isLoad = typeof(isLoad) == "undefined" ? false: isLoad;
	var dataRow = this._pos < 0 ? null : this._view[this._pos];

    this._view = [];
	var tempRow = null;

	if(this._filter == null){
		for ( var i = 0; i < this._rows.length; i++)
			this._view.push(this._rows[i]);

	}else if(typeof(this._filter) == "string"){
		var filterFunc =this._stringFiltering(this._filter);

		for ( var i = 0; i < this._rows.length; i++) {
			tempRow = this._rows[i];
			try{
			if (filterFunc(tempRow))
				this._view.push(tempRow);
			}catch(e){
				this.filter(null);
				throw e;
			}
		}
	}else{
		for ( var i = 0; i < this._rows.length; i++) {
			tempRow = this._rows[i];
			if (this._filter(tempRow))
				this._view.push(tempRow);
		}
	}

	if(dataRow == null) this._pos = -1;
	else this._pos = this._view.indexOf(dataRow);
	//this._pos = (this._pos - 1) < 0? -1 : (this._pos - 1);
	//try{//console.log("Data Filtering Time : " + ((new Date()).getTime() - startTime));}catch(e){}
	this._binder.drow(isLoad);
};

DataSet.prototype._stringFiltering = function(filter) {
	var filterStr = filter;	//this._filter;

	var valueMap = [];
	var lengthMap = [];
	var values = filterStr.match(/"[^"]*"/g);
	for(var i = 0 ; values != null && i < values.length; i++){
		var key = "#" + valueMap.length;
		valueMap.push(values[i]);
		lengthMap.push(values[i].length);
		filterStr = filterStr.replace(values[i], key);
	}

	values = filterStr.match(/'[^']*'/g);
	for(var i = 0 ; values != null && i < values.length; i++){
		var key = "#" + valueMap.length;
		valueMap.push(values[i]);
		lengthMap.push(values[i].length - 2);	//"'" 2자리 제외
		filterStr = filterStr.replace(values[i], key);
	}


	var strs = filterStr.match(/[^()+\-~!*\/%=<>&|?:()\[\]]*/g);
	var operators = filterStr.match(/[()+\-~!*\/%=<>&|?:()\[\]]/g);
	var operatorCnt = -1;
	var lenSeq = 0 ;

	for(var i = 0 ; i < strs.length; i++){
		var str = strs[i];
		if(str.match(/[^ ]/g) == null && str.length > 0)
			continue;

		str = str.trim();

		if(str == ""){
			strs[i] = operators[++operatorCnt];
		}else if(str.substr(0,1) != "\"" && str.substr(0,1) != "'"){	//숫자 혹은 데이셋의 키값이 될수 있슴.
			if(str == "null" || str.indexOf("#") == 0) {
				strs[i] = str;
				lenSeq = lenSeq + 1 ;			//
			} else if(str.match(/[^\d]/) != null ) {	//숫자가 아닌 문자가 포함되어 있는 값은 키이다.
//				if (this._rows.length != 0) {
//					var strLen = eval('this._rows[0].get('+ "'" + str + "'" + ').length') ;
//				}
//				if (strLen == lengthMap[lenSeq]) {
//					strs[i] = "dataSetRow.get('" + str + "')";
//				} else {
//					strs[i] = "String(dataSetRow.get('" + str + "')).substring(0," + lengthMap[lenSeq] + ")";
//				}
				strs[i] = "String(dataSetRow.get('" + str + "')).substring(0," + lengthMap[lenSeq] + ")";
			} else {
				strs[i] = str;
			}
		}else{
			strs[i] = str;
		}

	}

	filterStr = strs.join("");

	for(var i = valueMap.length -1 ; i >= 0 ; i-- ){
		filterStr = filterStr.replace("#" + i ,  valueMap[i]);
	}
	try{
		//console.log("filter : " + filterStr);
	}catch(e){}

	return new Function("dataSetRow", "return (" + filterStr + ");");
};

DataSet.prototype._stringFind = function(filter) {
	var filterStr = filter;	//this._filter;

	var valueMap = [];
	var lengthMap = [];
	var values = filterStr.match(/"[^"]*"/g);
	for(var i = 0 ; values != null && i < values.length; i++){
		var key = "#" + valueMap.length;
		valueMap.push(values[i]);
		filterStr = filterStr.replace(values[i], key);
	}

	values = filterStr.match(/'[^']*'/g);
	for(var i = 0 ; values != null && i < values.length; i++){
		var key = "#" + valueMap.length;
		valueMap.push(values[i]);
		filterStr = filterStr.replace(values[i], key);
	}


	var strs = filterStr.match(/[^()+\-~!*\/%=<>&|?:()\[\]]*/g);
	var operators = filterStr.match(/[()+\-~!*\/%=<>&|?:()\[\]]/g);
	var operatorCnt = -1;
	var lenSeq = 0 ;

	for(var i = 0 ; i < strs.length; i++){
		var str = strs[i];
		if(str.match(/[^ ]/g) == null && str.length > 0)
			continue;

		str = str.trim();

		if(str == ""){
			strs[i] = operators[++operatorCnt];
		}else if(str.substr(0,1) != "\"" && str.substr(0,1) != "'"){	//숫자 혹은 데이셋의 키값이 될수 있슴.
			if(str == "null" || str.indexOf("#") == 0) {
				strs[i] = str;
				lenSeq = lenSeq + 1 ;			//
			} else if(str.match(/[^\d]/) != null ) {	//숫자가 아닌 문자가 포함되어 있는 값은 키이다.
				strs[i] = "dataSetRow.get('" + str + "')";
			} else {
				strs[i] = str;
			}
		}else{
			strs[i] = str;
		}

	}

	filterStr = strs.join("");

	for(var i = valueMap.length -1 ; i >= 0 ; i-- ){
		filterStr = filterStr.replace("#" + i ,  valueMap[i]);
	}
	try{
		//console.log("filter : " + filterStr);
	}catch(e){}

	return new Function("dataSetRow", "return (" + filterStr + ");");
};
/**
 * 바이딩 혹은 필터에 의해 보여질 가상 데이터 Row 출력함.
 * 		-- 주의사항 : 실제 데이터셋의 데이터Row가 Call By Reference  --
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.view = function() {
	return this._view;
};

/**
 * 바이딩 혹은 필터에 의해 보여질 가상 데이터 Row 출력함.
 * @returns size(int)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.size = function() {
	return this._view.length;
};

/**
 * 현재 데이터 상태를 오리지널 데이터로 변경. false일 경우 위치가 -1로 가벼리면서 dataSet.bind-1.5.js => _changedValue 이함수에서 Return이 되면서 자료가 Set이 안됨
 * @returns size(int)
 * @author chocopka.
 * @since  2020-11-09
 * @version 1.0
 */
DataSet.prototype.apply = DataSet.prototype.applyChange = function(isPosition) {
	var pos = this.getPosition();
	//this._filter = null;
    this._deleteRow = [];
    this._view = [];

	isPosition = typeof(isPosition) == "undefined"? false:true ;

	for(var i = 0 ; i < this._rows.length ; i++){
		this._rows[i].apply();
	}
	this._filtering();
	if(isPosition)
		this.setPosition(-1, true);
	else
		this.setPosition(pos, true);
};

/**
 * 검색할 컬럼의 값이 일치하는 Index.
 * 		-- 조회된 데이터가 없을시  -1을 출력함.
 * @param colNm(string)
 * @param value(string)
 * @returns index(int)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.find = function(colNm, value) { //
	for(var i = 0 ; i < this.view().length; i++){
		if(this.view()[i].get(colNm) == value)
			return i;
	}
	return -1;
};

DataSet.prototype.findExpr = function(str, row) { //
	var filterFunc =this._stringFind(str);
	var rowNum = 0 ;
	if (typeof(row) == "undefined") {
		rowNum = 0 ;
	} else {
		rowNum = row ;
	}
	for ( var i = rowNum; i < this._rows.length; i++) {
		tempRow = this._rows[i];
		try{
		if (filterFunc(tempRow))
			return i;
		}catch(e){}
	}

	return -1;
};

/**
 * 검색할 컬럼의 값이 일치하는 Row의 DataSetRow를 출력함.
 * 		-- 조회된 데이터가 없을시  'undefined'을 출력함.
 * @param colNm(string)
 * @param value(string)
 * @returns row(Dataset.DataSetRow)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.findRow = function(colNm, value) { //
	for(var i = 0 ; i < this.view().length; i++){
		if(this.view()[i].get(colNm) == value)
			return this.view()[i];
	}
};

/**
 * 검색할 컬럼의 값이 일치하는 Index.
 * 		-- 조회된 데이터가 없을시  -1을 출력함.
 * @param colNm(string)
 * @param value(string)
 * @returns index(int)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.dataSetRowTofind = function(dataSetRow) {
	return this._view.indexOf(dataSetRow);
};

/**
 * 검색할 컬럼의 값이 일치하는 Index.
 * 		-- 조회된 데이터가 없을시  -1을 출력함.
 * @param colNm(string)
 * @returns index(int)
 * @author Jun.
 * @since  2014-11-20
 * @version 1.0
 */
DataSet.prototype.sort = function(colId, isAsc, owner) {
	if(typeof(colId) == "string"){
		this._view.sort(function(a,b){
			var colVal1 = a.get(colId).toLowerCase();
			var colVal2 = b.get(colId).toLowerCase();
			if(isAsc){
                return !(colVal1 < colVal2); //sort string ascending
			}else{
                return (colVal1 < colVal2); //sort string ascending
			}
			return 0;
		});
	}else if(colId instanceof Object){
		var _sortInfo = colId;
		var list = this._view;
        var sortInfoArray = [];
        var that;
        var getKeyValue = function getKeyValue(_item, _key, formatter) {
        	var _value = "";
	    	that = {
	                 key: _key,
	                 item: _item,
	                 list: list
	             };
	    	if(formatter instanceof Function){
	    		_value = formatter.call(that);
	    	} else {
                _value = _item[_key];
            }
            return _value;
       };


       for (var k in _sortInfo) {
           sortInfoArray[_sortInfo[k].seq] = { key: k, order: _sortInfo[k].orderBy, formatter: _sortInfo[k].formatter };
       }

       var i = 0,
           l = sortInfoArray.length,
           _a_val = void 0,
           _b_val = void 0;

       list.sort(function (_a, _b) {
           for (i = 0; i < l; i++) {
               _a_val = getKeyValue(_a.get(), sortInfoArray[i].key, sortInfoArray[i].formatter);
               _b_val = getKeyValue(_b.get(), sortInfoArray[i].key, sortInfoArray[i].formatter);

               if ((typeof _a_val === "undefined" ? "undefined" : _typeof(_a_val)) !== (typeof _b_val === "undefined" ? "undefined" : _typeof(_b_val))) {
                   _a_val = '' + _a_val;
                   _b_val = '' + _b_val;
               }
               if (_a_val < _b_val) {
                   return sortInfoArray[i].order === "asc" ? -1 : 1;
               } else if (_a_val > _b_val) {
                   return sortInfoArray[i].order === "asc" ? 1 : -1;
               }
           }
       });
       this._view = list;
	}
//	this._binder.sort(owner);
	this._binder.sort(this._view);
};

/**
 * 데이터셋에 HTML Element를 바인드 시킴
 * @param obj(HTMLElement)
 * @param option(JSONObject)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.bind = function(obj, option){
	this._binder.add(obj, option);
};
DataSet.prototype.getColumns = function(){
	return this._columns.getColumns();
};
DataSet.prototype.setColumns = function(columns){
	this._columns = new DataSet.DataSetColumns(columns);
};

/**
 * 데이터셋에 HTML Element를 바인드 해제시킴
 * @param obj(HTMLElement)
 * @param option(JSONObject)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.unBind = function(obj){
	this._binder.remove(obj);
};

/**
 * 작업중인 그리드를 저장함.
 * @param obj(HTMLElement)
 * @param option(JSONObject)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.prototype.saveRow = function(){
	this._binder.saveRows();
};

DataSet.prototype.getGroupingList = function(index){
	return this.view()[index].getGroupingList();
};

DataSet.prototype.getGroupingBy = function(index){
	return this.view()[index].getGroupingBy();
};

DataSet.prototype.isGrouping = function(index){
	return this.view()[index].isGrouping();
};
DataSet.prototype.setModified = function(index, flag){
	this.view()[index].setModified(flag);
};
DataSet.prototype.isDisableSelection = function(index){
	return this.view()[index].isDisableSelection();
};
DataSet.prototype.isSelected = function(index){
	return this.view()[index].isSelected();
};
DataSet.prototype.removeAtSelectedRows = function () {
	var self = this;
	var selectedRows = self.getSelectedRows();
	selectedRows.sort(function (prev, next) {
            return next - prev;
        })
		.forEach(function(e){self.remove(e, false);})

	if(selectedRows.length < 1)
		return;

	var firstRow = selectedRows[selectedRows.length -1];
	firstRow = this.size()-1 < firstRow? firstRow-1: firstRow;
	this.setPosition(firstRow-1, true);
};
DataSet.prototype.setSelected = function(index, flag){
	this.view()[index].setSelected(flag);
};
DataSet.prototype.getSelectedRows = function(){
	var rows = [];
    for (var i = 0, length = this._view.length; i < length; i++)
        if (this.isSelected(i))
			rows.push(i);

    return rows;
};
DataSet.prototype.createGroupingData = function(_groupingBy, selectedDataIndexs){
    var i = 0,
	    l = this._view.length,
	    returnList = [],
	    appendIndex = 0,
	    dataRealRowCount = 0;
	var groupingKeys = _groupingBy.map(function (val) {
	    return {
	        key: val,
	        compareString: "",
	        grouping: false,
	        list: []
	    };
	});
	var gi = 0,
	    gl = groupingKeys.length,
	    compareString = void 0,
	    appendRow = [],
	    ari = void 0;
	for (; i < l + 1; i++) {
	    gi = 0;
        compareString = "";
        appendRow = [];
        for (; gi < gl; gi++) {
            if (this._view[i]) {
                compareString += "$|$" + this._view[i].get(groupingKeys[gi].key);
            }
            if (appendIndex > 0 && compareString != groupingKeys[gi].compareString) {
                var appendRowItem = { keys: [], labels: [], list: groupingKeys[gi].list };
                for (var ki = 0; ki < gi + 1; ki++) {
                    appendRowItem.keys.push(groupingKeys[ki].key);
                    appendRowItem.labels.push(this._view[i - 1].get(groupingKeys[ki].key));
                }
                appendRow.push(appendRowItem);
                groupingKeys[gi].list = [];
            }
    		var row = this._view[i];
    		/*if(this._view[i]){
	    		//row = DataSet.Util.objectClone(this._view[i].get());
	    		row["_dataSetRow"] = this._view[i];
    		}*/

            groupingKeys[gi].list.push(row);
            groupingKeys[gi].compareString = compareString;
        }

        ari = appendRow.length;
        while (ari--) {
            //returnList.push({ __isGrouping: true, __groupingList: appendRow[ari].list, __groupingBy: { keys: appendRow[ari].keys, labels: appendRow[ari].labels } });
            returnList.push(new DataSet.GroupingRow({__isGrouping: true, __groupingList: appendRow[ari].list, __groupingBy: { keys: appendRow[ari].keys, labels: appendRow[ari].labels } }, this ));
        }

        if (this._view[i]) {
            if (this._view[i].isSelected()) {
           	 	selectedDataIndexs.push(i);
            }
            returnList.push(this._view[i]);
            appendIndex++;
        }
	}
	this._view = returnList;

};
DataSet.prototype.clearGroupingData = function(){
	for(var i = this._view.length - 1 ; i >= 0; i--){
		if(this._view[i] instanceof DataSet.GroupingRow)
			this._view.remove(i);
	}
};


/**
 * @class 데이터셋 Row
 * @param JSONObject
 * @returns this{DataSet.DataSetRow}
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow = function(obj, dataSet) {	// 데이터 Row
	this._data = {};
	this._dataSet = null;
	this._orgData = null;
	this._isGrouping = false;
	this._isModified = true;
	this._isDisableSelection = false;
	this._isSelected = false;
	this._rowStatus = "NORMAL";

	if (typeof (obj) != "undefined"){
		if(obj instanceof DataSet){
			this._dataSet = obj;
		}else {
			rows = DataSet.Util.objectClone(obj);
			//this._data = DataSet.Util.objectClone(obj);
			for(var key in rows){
				var value = rows[key];
				if(key == "__isGrouping" || key == "__modified__" || key == "__disable_selection__" || key == "__selected__"){
					if(key == "__isGrouping")
						this._isGrouping = value;
					else if(key == "__modified__")
						this._isModified = value;
					else if(key == "__disable_selection__")
						this._isDisableSelection = value;
					else if(key == "__selected__")
						this._isSelected = value;

					delete rows[key];
					continue;
				}


				if(value == null)
					rows[key] = "";
			}
			this._data = rows;
			if(typeof (dataSet) != "undefined")
				this._dataSet = dataSet;
		}
	}
};

/**
 * 데이터Row의 특정 컬럼 값을 수정함
 * @param key(string)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.set = function(key, value) {
	var columns = this._dataSet._columns;
	var column = columns.getColumn(key);

	if (!columns.isColumn(key)){
		return;
	} else if (value == this._data[key]){
		return;
	} else if (value != this._data[key] && this._orgData == null) {
		this._orgData = DataSet.Util.objectClone(this._data);
	}
	this._data[key] = value;

	if(!column.status){
		if(this._orgData != null)
			this._orgData[key] = value;
		return;
	}else{
		this.setStatus("UPDATE");
	}

	if (this.equals()) {
		this._orgData = null;
		this.setStatus("NORMAL");
	}
};

/**
 * 현재 데이터와 오리지널 데이터를 비교함
 * @returns equals(boolean)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.equals = function() {
	if (this._orgData == null)
		return true;
	for ( var key in this._data) {
		if (this._data[key] != this._orgData[key])
			return false;
	}
	return true;
};

/**
 * 데이터Row의 상태를 변경함 ADD된 데이터일 경우는 삭제 되기 전까지 INSERT임.
 * @param status(string)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.setStatus = function(status) {
	if (this._rowStatus != "INSERT")
		this._rowStatus = status;
};

/**
 * 데이터Row의 상태를 출력함.
 * @returns status(string)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.getStatus = function() {
	return this._rowStatus;
};

/**
 * 데이터Row의 특정 컬럼 값을 출력함.
 * @param key(string)
 * @returns value(Object)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.getDataSet = function() {
	return this._dataSet;
};

/**
 * 데이터Row의 특정 컬럼 값을 출력함.
 * @param key(string)
 * @returns value(Object)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.get = function(key) {

	if (typeof (key) == "undefined")
		return this._getColToData(this._data);

	var columns = this._dataSet._columns;

	if (!columns.isColumn(key)){
		return;
	}

	return typeof(this._data[key]) == "undefined"? "" :this._data[key];
};
DataSet.DataSetRow.prototype.getCurrentData = function() {

	if (typeof (key) == "undefined")
		return this._getColToData(this._data, true);
};

DataSet.DataSetRow.prototype._getColToData = function(data, withDefined) {
	withDefined = withDefined||false;
	var cols = this._dataSet._columns.getColumns();
	var rsl = {};
	if(cols == null)
		return data;

	var col = null;
	for(var i = 0 ; i < cols.length ; i++){
		col = cols[i].key;
		if(withDefined && typeof(data[col]) == "undefined")
			continue;
		rsl[col] = typeof(data[col]) == "undefined" || data[col] == null ? "": data[col];
	}
	return rsl;
};

/**
 * 데이터Row를 복사하여 출력함.
 * @returns value(Object)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.clone = function() {
    var data = this._getColToData(this._data);

	return DataSet.Util.objectClone(data);
};

/**
 * 데이터Row의 특정 컬럼의 오리지널 값을 출력함
 * @param key(string)
 * @returns value(Object)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.getOrg = function(key) {
	if (typeof (key) == "undefined"){
		var data = (this._orgData == null) ? this._data : this._orgData;
		return this._getColToData(data);
	}

	return (this._orgData == null) ? this._data[key] : this._orgData[key];
};

/**
 * 데이터 Row를 삭제함. 상태값만 변경
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.remove = function() {
	this._rowStatus = "DELETE";
};

/**
 * 데이터 RowStatus를 초기화하고 오리지널 데이터를 삭제.
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.apply = function() {
	this._rowStatus = "NORMAL";
	this._orgData = null;
};

/**
 * 데이터 Row를 처음 상태로 되돌림.
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetRow.prototype.reset = function() {
	if(this._rowStatus == "INSERT")
		return;

	this._rowStatus = "NORMAL";
	this._data  = this.getOrg();
	this._orgData = null;
};

DataSet.DataSetRow.prototype.isDisableSelection = function(){
	return this._isDisableSelection;
};

DataSet.DataSetRow.prototype.isGrouping = function(){
	return this._isGrouping;
};

DataSet.DataSetRow.prototype.setModified = function(flag){
	this._isModified = flag;
};

DataSet.DataSetRow.prototype.isSelected = function(){
	return this.__selected__;
};

DataSet.DataSetRow.prototype.setSelected = function(flag){
	this.__selected__ = flag;
};


/**
 * @class 데이터셋 Row
 * @param JSONObject
 * @returns this{DataSet.DataSetRow}
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow = function(obj, dataSet) {	// 데이터 Row
	this._dataList = {};
	this._dataSet = null;
	this._isGrouping = true;
	this._isModified = false;
	this._isDisableSelection = true;
	this._isSelected = false;
	this._rowStatus = "GROUP";

	if (typeof (obj) != "undefined"){
		if(obj instanceof DataSet){
			this._dataSet = obj;
		}else {
			this._dataList = obj;
			if(typeof (dataSet) != "undefined")
				this._dataSet = dataSet;
		}
	}
};


/**
 * 데이터Row의 특정 컬럼 값을 수정함
 * @param key(string)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.set = function(key, value) {
	throw "Grouping Row는 변경할 수 없습니다.";
};

/**
 * 현재 데이터와 오리지널 데이터를 비교함
 * @returns equals(boolean)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.equals = function() {
	return true;
};

/**
 * 데이터Row의 상태를 변경함 ADD된 데이터일 경우는 삭제 되기 전까지 INSERT임.
 * @param status(string)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.setStatus = function(status) {
};

/**
 * 데이터Row의 상태를 출력함.
 * @returns status(string)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.getStatus = function() {
	return this._rowStatus;
};

/**
 * 데이터Row의 특정 컬럼 값을 출력함.
 * @param key(string)
 * @returns value(Object)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.getDataSet = function() {
	return this._dataSet;
};

/**
 * 데이터Row의 특정 컬럼 값을 출력함.
 * @param key(string)
 * @returns value(Object)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.get = function(key) {

	if (typeof (key) == "undefined")
		return this._getColToData(this._dataList);

	var columns = this._dataSet._columns;

	if (!columns.isColumn(key)){
		return;
	}

	return null;
};
DataSet.GroupingRow.prototype.getCurrentData = function() {
		return this._getColToData(this.get(), true);
};

DataSet.GroupingRow.prototype._getColToData = function(data, withDefined) {
	withDefined = withDefined||false;
	var cols = this._dataSet._columns.getColumns();
	var rsl = {};
	if(cols == null)
		return data;

	var col = null;
	for(var i = 0 ; i < cols.length ; i++){
		col = cols[i].key;
		if(withDefined && typeof(data[col]) == "undefined")
			continue;
		rsl[col] = typeof(data[col]) == "undefined" || data[col] == null ? "": data[col];
	}
	return rsl;
};

/**
 * 데이터Row를 복사하여 출력함.
 * @returns value(Object)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.clone = function() {
	var data = this._getColToData(this.get());

	return DataSet.Util.objectClone(data);
};

/**
 * 데이터Row의 특정 컬럼의 오리지널 값을 출력함
 * @param key(string)
 * @returns value(Object)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.getOrg = function(key) {
};

/**
 * 데이터 Row를 삭제함. 상태값만 변경
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.remove = function() {
};

/**
 * 데이터 RowStatus를 초기화하고 오리지널 데이터를 삭제.
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.apply = function() {
};

/**
 * 데이터 Row를 처음 상태로 되돌림.
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.GroupingRow.prototype.reset = function() {
};

DataSet.GroupingRow.prototype.setModified = function(flag){
};

DataSet.GroupingRow.prototype.isDisableSelection = function(){
	return this._isDisableSelection;
};

DataSet.GroupingRow.prototype.getGroupingList = function(index){
	var rows = [];
	for(var i = 0 ; i < this._dataList.__groupingList.length; i++)
		rows.push(this._dataList.__groupingList[i].get());

	return rows;
};

DataSet.GroupingRow.prototype.getGroupingBy = function(index){
	return this._dataList.__groupingBy;
};

DataSet.GroupingRow.prototype.isGrouping = function(){
	return this._isGrouping;
};

DataSet.GroupingRow.prototype.isSelected = function(){
	return this.__selected__;
};

DataSet.GroupingRow.prototype.setSelected = function(flag){
	throw "Grouping Row는 선택할 수 없습니다.";
};


/**
 * @class 데이터셋 Columns
 * @param JSONObject
 * @returns this{DataSet.DataSetColumns}
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.DataSetColumns = function(columns){
	this._columns = null;
	this.setColumns(columns);
};

DataSet.DataSetColumns.prototype = {

	/**
	 * 데이터Columns를 설정함.
	 * @param key(string)
	 * @author Jun.
	 * @since  2013-11-18
	 * @version 1.2
	 */
	setColumns: function(columns) {
		if(typeof(columns) == "undefined")
			return this._columns = null;

		this._columns = [];
		for(var i = 0 ; i < columns.length; i++){
			var column = columns[i];
			var colArr = column.split(":");
			var colMap = {
				key : colArr[0],
				type : "string",
				len : -1,
				status : true
			};

			for(var j = 1 ; j < colArr.length; j++){
				var type = colArr[j];
				if(type.startsWith("string") || type.startsWith("number")){
					var len = type.match(/[(]([^)]+)[)]/);
					len = len?len[1]: -1;
					colMap.type = type.match(/\w+/)[0];
					colMap.len = len;
				}else if(type == "nostatus"){
					colMap.status = false;
				}
			}
			this._columns.push(colMap);
		}

		//this._columns = typeof(columns) == "undefined" ? null : columns;
	},

	/**
	 * 데이터Columns를 출력함.
	 * @returns value(Object)
	 * @author Jun.
	 * @since  2013-11-18
	 * @version 1.2
	 */
	getColumns: function() {
		return this._columns;
	},

	/**
	 * 데이터Columns를 출력함.
	 * @returns value(Object)
	 * @author Jun.
	 * @since  2013-11-18
	 * @version 1.2
	 */
	isColumn: function(key) {
		if(this._columns == null)
			return true;
		return !!this._columns.filter(function(column){return column.key == key}).length;	//this._columns.indexOf(key) > -1;
	},

	/**
	 * 데이터Columns를 출력함.
	 * @returns value(Object)
	 * @author Jun.
	 * @since  2013-11-18
	 * @version 1.2
	 */
	getColumn: function(key) {
		if(this._columns == null)
			return undefined;
		return this._columns.filter(function(column){return column.key == key})[0];	//this._columns.indexOf(key) > -1;
	}
};

/**
 * @class 데이터셋에서 필요한 .
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
*/

DataSet.Util = {};	// 데이터셋에서 사용할 Util

/**
 * 데이터 출력혹은 원본을 유지해야 할경우 데이터를 복사함.
 * @param obj(JSONObject)
 * @return clone(JSONObject)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.Util.objectClone = function(obj) {
	var clone = {};
	var value = null;
	var key = null;

	for (key in obj) {
		value = obj[key];

		if (value == null) {
			clone[key] = value;
		}else if(typeof(value.tagName) == "undefined"){
			clone[key] = value;
		}else if (typeof value == 'object') {
			clone[key] = this.objectClone(value);
		} else {
			/*if(typeof(encode) != "undefined" && encode)
				clone[key] = encodeURIComponent( value);
			else*/
				clone[key] = value;
		}
	}

	return clone; //$.extend(true,{},obj);//
};

/**
 * 객체에 이벤트를 추가함.
 * @param elm(HTMLElement)
 * @param eventNm(String)
 * @param handler(function)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.Util.addEvent = function(elm, eventNm, handler) {
	DataSet.Util.removeEvent(elm, eventNm, handler);

	if (elm.addEventListener) {
		elm.addEventListener(eventNm, handler);
	} else if (elm.attachEvent) {
		elm.attachEvent("on" + eventNm, handler);
	}
};

/**
 * 객체에 이벤트를 제거함.
 * @param elm(HTMLElement)
 * @param eventNm(String)
 * @param handler(function)
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.Util.removeEvent = function(elm, eventNm, handler) {
	if (elm.removeEventListener) {
		elm.removeEventListener(eventNm, handler);
	} else if (elm.detachEvent) {
		elm.detachEvent("on" + eventNm, handler);
	}
};

var saveAs = saveAs
|| (typeof navigator !== 'undefined' && navigator.msSaveOrOpenBlob && navigator.msSaveOrOpenBlob.bind(navigator))
|| (function(view) {

      try{
      "use strict";
      var
                doc = view.document
                // only get URL when necessary in case BlobBuilder.js hasn't overridden it yet
              , get_URL = function() {
                      return view.URL || view.webkitURL || view;
              }
              , URL = view.URL || view.webkitURL || view
              , save_link = doc.createElementNS("http://www.w3.org/1999/xhtml", "a")
              , can_use_save_link =  !view.externalHost && "download" in save_link
              , click = function(node) {
                      var event = doc.createEvent("MouseEvents");
                      event.initMouseEvent(
                              "click", true, false, view, 0, 0, 0, 0, 0
                              , false, false, false, false, 0, null
                      );
                      node.dispatchEvent(event);
              }
              , webkit_req_fs = view.webkitRequestFileSystem
              , req_fs = view.requestFileSystem || webkit_req_fs || view.mozRequestFileSystem
              , throw_outside = function (ex) {
                      (view.setImmediate || view.setTimeout)(function() {
                              throw ex;
                      }, 0);
              }
              , force_saveable_type = "application/octet-stream"
              , fs_min_size = 0
              , deletion_queue = []
              , process_deletion_queue = function() {
                      var i = deletion_queue.length;
                      while (i--) {
                              var file = deletion_queue[i];
                              if (typeof file === "string") { // file is an object URL
                                      URL.revokeObjectURL(file);
                              } else { // file is a File
                                      file.remove();
                              }
                      }
                      deletion_queue.length = 0; // clear queue
              }
              , dispatch = function(filesaver, event_types, event) {
                      event_types = [].concat(event_types);
                      var i = event_types.length;
                      while (i--) {
                              var listener = filesaver["on" + event_types[i]];
                              if (typeof listener === "function") {
                                      try {
                                              listener.call(filesaver, event || filesaver);
                                      } catch (ex) {
                                              throw_outside(ex);
                                      }
                              }
                      }
              }
              , FileSaver = function(blob, name) {
                      // First try a.download, then web filesystem, then object URLs
                      var
                                filesaver = this
                              , type = blob.type
                              , blob_changed = false
                              , object_url
                              , target_view
                              , get_object_url = function() {
                                      var object_url = get_URL().createObjectURL(blob);
                                      deletion_queue.push(object_url);
                                      return object_url;
                              }
                              , dispatch_all = function() {
                                      dispatch(filesaver, "writestart progress write writeend".split(" "));
                              }
                              // on any filesys errors revert to saving with object URLs
                              , fs_error = function() {
                                      // don't create more object URLs than needed
                                      if (blob_changed || !object_url) {
                                              object_url = get_object_url(blob);
                                      }
                                      if (target_view) {
                                              target_view.location.href = object_url;
                                      } else {
                      window.open(object_url, "_blank");
                  }
                                      filesaver.readyState = filesaver.DONE;
                                      dispatch_all();
                              }
                              , abortable = function(func) {
                                      return function() {
                                              if (filesaver.readyState !== filesaver.DONE) {
                                                      return func.apply(this, arguments);
                                              }
                                      };
                              }
                              , create_if_not_found = {create: true, exclusive: false}
                              , slice
                      ;
                      filesaver.readyState = filesaver.INIT;
                      if (!name) {
                              name = "download";
                      }
                      if (can_use_save_link) {
                              object_url = get_object_url(blob);
                              // FF for Android has a nasty garbage collection mechanism
                              // that turns all objects that are not pure javascript into 'deadObject'
                              // this means `doc` and `save_link` are unusable and need to be recreated
                              // `view` is usable though:
                              doc = view.document;
                              save_link = doc.createElementNS("http://www.w3.org/1999/xhtml", "a");
                              save_link.href = object_url;
                              save_link.download = name;
                              var event = doc.createEvent("MouseEvents");
                              event.initMouseEvent(
                                      "click", true, false, view, 0, 0, 0, 0, 0
                                      , false, false, false, false, 0, null
                              );
                              save_link.dispatchEvent(event);
                              filesaver.readyState = filesaver.DONE;
                              dispatch_all();
                              return;
                      }
                      // Object and web filesystem URLs have a problem saving in Google Chrome when
                      // viewed in a tab, so I force save with application/octet-stream
                      // http://code.google.com/p/chromium/issues/detail?id=91158
                      if (view.chrome && type && type !== force_saveable_type) {
                              slice = blob.slice || blob.webkitSlice;
                              blob = slice.call(blob, 0, blob.size, force_saveable_type);
                              blob_changed = true;
                      }
                      // Since I can't be sure that the guessed media type will trigger a download
                      // in WebKit, I append .download to the filename.
                      // https://bugs.webkit.org/show_bug.cgi?id=65440
                      if (webkit_req_fs && name !== "download") {
                              name += ".download";
                      }
                      if (type === force_saveable_type || webkit_req_fs) {
                              target_view = view;
                      }
                      if (!req_fs) {
                              fs_error();
                              return;
                      }
                      fs_min_size += blob.size;
                      req_fs(view.TEMPORARY, fs_min_size, abortable(function(fs) {
                              fs.root.getDirectory("saved", create_if_not_found, abortable(function(dir) {
                                      var save = function() {
                                              dir.getFile(name, create_if_not_found, abortable(function(file) {
                                                      file.createWriter(abortable(function(writer) {
                                                              writer.onwriteend = function(event) {
                                                                      target_view.location.href = file.toURL();
                                                                      deletion_queue.push(file);
                                                                      filesaver.readyState = filesaver.DONE;
                                                                      dispatch(filesaver, "writeend", event);
                                                              };
                                                              writer.onerror = function() {
                                                                      var error = writer.error;
                                                                      if (error.code !== error.ABORT_ERR) {
                                                                              fs_error();
                                                                      }
                                                              };
                                                              "writestart progress write abort".split(" ").forEach(function(event) {
                                                                      writer["on" + event] = filesaver["on" + event];
                                                              });
                                                              writer.write(blob);
                                                              filesaver.abort = function() {
                                                                      writer.abort();
                                                                      filesaver.readyState = filesaver.DONE;
                                                              };
                                                              filesaver.readyState = filesaver.WRITING;
                                                      }), fs_error);
                                              }), fs_error);
                                      };
                                      dir.getFile(name, {create: false}, abortable(function(file) {
                                              // delete file if it already exists
                                              file.remove();
                                              save();
                                      }), abortable(function(ex) {
                                              if (ex.code === ex.NOT_FOUND_ERR) {
                                                      save();
                                              } else {
                                                      fs_error();
                                              }
                                      }));
                              }), fs_error);
                      }), fs_error);
              }
              , FS_proto = FileSaver.prototype
              , saveAs = function(blob, name) {
                      return new FileSaver(blob, name);
              }
      ;
      FS_proto.abort = function() {
              var filesaver = this;
              filesaver.readyState = filesaver.DONE;
              dispatch(filesaver, "abort");
      };
      FS_proto.readyState = FS_proto.INIT = 0;
      FS_proto.WRITING = 1;
      FS_proto.DONE = 2;

      FS_proto.error =
      FS_proto.onwritestart =
      FS_proto.onprogress =
      FS_proto.onwrite =
      FS_proto.onabort =
      FS_proto.onerror =
      FS_proto.onwriteend =
              null;

      view.addEventListener("unload", process_deletion_queue, false);
      }catch(e){}
      return saveAs;
}(this.self || this.window || this.content));
//`self` is undefined in Firefox for Android content script context
//while `this` is nsIContentFrameMessageManager
//with an attribute `content` that corresponds to the window

if (typeof module !== 'undefined') module.exports = saveAs;

function saveAsCSV(str, fileName){
	var BB = window.Blob;
    try{
        saveAs(
                  new BB(
                          [str]
                        , {type: "text/plain;charset=euc-kr"}
                )
                , fileName + ".csv"
        );
    }catch(e){
    	var frm = $("<iframe>");
    	$("body").append(frm);
        var frmEle = frm[0];
    	var frmDoc = frmEle.document;
    	//frmDoc.charset = "utf-8";
    	//frmDoc.charset = document.charset;
    	//frmDoc.charset = "ks_c_5601-1987";
    	//frmDoc.open('text/csv','replace');
    	//frmDoc.charset = "utf-8";
    	var openDoc = frmDoc.open( 'text/csv','replace');
    	//frmDoc.open('text/plain','replace');
    	openDoc.charset = "ms949";
    	openDoc.write(str);
    	openDoc.close();
    	openDoc.focus();
    	openDoc.execCommand("SaveAs", true, fileName + ".csv"); // 저장을 호출합니다.
    	//frm.remove();
    }
}

//fds : 모든데이타를 받는 DataSet, tds : 모든데이타를 주는 DataSet
function dataSetCopy(fds, tds) {
	tds.setAllData(fds.getAllData());
}