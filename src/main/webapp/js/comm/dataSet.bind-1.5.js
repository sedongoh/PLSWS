/**
 * @class 데이터셋 Bind
 * @param dataSet(DataSet)
 * @return this{DataSet.Bind}
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.Bind = function(dataSet){
	this.dataSet = dataSet;
	this.objs = [];
	this.isDrow = true;
};

DataSet.Bind.prototype = {
	/**
	 * HTML Element를 데이터셋에 바인드 시키고 데이터를 해당 HTML Element에 출력함
	 * @param obj(HTMLElement)
	 * @param option(JSONObject)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	add: function(obj, option){
		var bindObj = null;
		if(typeof(obj) == "undefined"){
			throw "객체가 올바르게 지정되지 않았습니다.";
		}

		for(var i = 0 ; i < this.objs.length; i++){
			if(this.objs[i].equals(obj))
				return;
		}

		for(var bind in DataSet.Bind){
			try{
				if(DataSet.Bind[bind].isBind(obj)){
					bindObj = new DataSet.Bind[bind](obj, this.dataSet, option);
					break;
				}
			}catch(e){
				(console||{log:function(){}}).log(e);
			}
		}

		if(bindObj == null)
			throw "해당 객체에 대한 Bind가 존재 하지 않습니다.";

		this.objs.push(bindObj);
		bindObj.attach();
		bindObj.drow();
	},
	/**
	 * HTML Element를 데이터셋에 바인드 해제함.
	 * @param obj(HTMLElement)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	remove: function(obj){
		var i;
		for(i = 0 ; i < this.objs.length; i++){
			if(this.objs[i].obj == obj)
				break;
		}
		if(this.objs.length == i)
			return;
		var bindObj = this.objs[i];
		bindObj.detach();
		this.objs.remove(i, i);
	},
	/**
	 * 바인드 된 HTML Element에 데이터를 출력함
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	drow: function(isLoad){
		var objs = this.objs;
		for(var i = 0 ; i < objs.length ; i++)
			objs[i].drow(isLoad);
	},
	/**
	 * 바인드 된 HTML Element에 데이터를 출력함
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	sort: function(owner){
		var objs = this.objs;
		for(var i = 0 ; i < objs.length ; i++){
			if(objs[i].sort)
				objs[i].sort(owner);
		}
	},
	/**
	 * 특정 DataSetRow가 변경 되었을때. 해당 Row의 데이터를 HTML Element에 출력함
	 * @param index(int)
	 * @param key(String)
	 * @param value(Object)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDrow: function(index, key, value, owner){
		if(this.isDrow == false)
			return ;

		this.isDrow = false;

		var objs = this.objs;
		try{
			for(var i = 0 ; i < objs.length ; i++){
				var startTime = (new Date()).getTime();
				//try{console.log(objs[i] + " : drow Start : ");}catch(e){}
				objs[i].posDrow(index, key, value, owner);
				//try{console.log("drow Time : " + ((new Date()).getTime() - startTime));}catch(e){}
			}
		}catch(e){}
		this.isDrow = true;

	},
	/**
	 * 특정 DataSetRow가 추가 되었을때. 해당 Row의 데이터를 HTML Element에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @param privDataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posAdd: function(index, dataSetRow, privDataSetRow){
		var objs = this.objs;
		for(var i = 0 ; i < objs.length ; i++)
			objs[i].posAdd(index, dataSetRow, privDataSetRow);
	},
	/**
	 * 특정 DataSetRow가 삭제 되었을때. 해당 Row의 데이터를 HTML Element에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDel: function(index, dataSetRow){
		var objs = this.objs;
		for(var i = 0 ; i < objs.length ; i++)
			objs[i].posDel(index, dataSetRow);
	},
	saveRows : function(){
		var objs = this.objs;
		for(var i = 0 ; i < objs.length ; i++){
			if(objs[i] instanceof DataSet.Bind.Grid || objs[i] instanceof DataSet.Bind.SlickGrid){
				objs[i]._setSave();
			}
		}
	}
};

/**
 * @class 데이터셋 Bind
 * @param grid(jQuery.jqGrid)
 * @param dataSet(DataSet)
 * @return this{DataSet.Bind.Grid}
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.Bind.Grid = function(grid, dataSet, option){
	this.grid = this.obj = grid;
	this.dataSet = dataSet;
	this.editRowId = null;
	this._oldRowId = null;
	this._curPage = 1;
	this.emptyBox = null;
	this.option = {
		isEmptyText : true,	// 조회된 데이터가 없을경우 메시지를 남길지 여부
		emptyText: "There is no data",	// 조회된 데이터가 없을 경우 표시될 메시지
		editType : "doubleClick" // 에디터 모드로 TYPE : doubleClick, onClick, cellClick
	};

	if(typeof(option) != "undefined"){
		for(var key in option){
			this.option[key] = option[key];
		}
	}
	this.emptyBox = $("<div style=\"width: 100%; text-align: center; padding-top: 20px;\">"+this.option.emptyText+"</div>");

	this._onSelectRow = null;
	this._onCellSelect = null;
	this._ondblClickRow = null;
	this._afterSaveCell = null;
	this._onPaging = null;
};
DataSet.Bind.Grid.isBind = function(obj){
	if(typeof(obj.jqGrid) == "function" )
		return true;
	return false;
};
DataSet.Bind.Grid.prototype = {
	equals: function(obj){
		try{
			return this.obj.get(0) == obj.get(0);
		}catch(e){
			return false;
		}
	},
	/**
	 * 데이터 바인딩을 위해 이벤트를 추가함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	attach: function(){
		var grid = this.grid;
		var _that = this;

		var gridParam = grid.jqGrid('getGridParam');
		var _onSelectRow = this._onSelectRow = gridParam.onSelectRow;
		var _onCellSelect = this._onCellSelect = gridParam.onCellSelect;
		var _ondblClickRow = this._ondblClickRow = gridParam.ondblClickRow;
		var _afterSaveCell = this._afterSaveCell = gridParam.afterSaveCell;
		var _onPaging = this._onPaging = gridParam.onPaging;
		var _oldPos;

		this._oldRowId = null;

		if(this.option.editType == 'cellClick'){
			grid.jqGrid('setGridParam', {
				"cellEdit": true,
				"cellsubmit": "clientArray"
			});

		}


		var event = {
			onSelectRow: function(rowid, status, e){
				var selarrrow = gridParam.selarrrow;

				if(gridParam.multiselect){
					if(selarrrow.indexOf(rowid) > -1){
						_that._setDataPosition(rowid, status, e);
					}else if(selarrrow.indexOf(rowid) == -1 && selarrrow.length > 0){
						_that._setDataPosition(selarrrow[0]);
					}else if(selarrrow.length == 0 && _that.dataSet.getPosition() > -1){
						_that.dataSet.setPosition(-1);
					}else{
						return;
					}

					if(typeof(_onSelectRow) != "undefined" && _onSelectRow != null)
						_onSelectRow(rowid, status, e);
				}else{
					if(_that._oldRowId == rowid)
						return;

					_that._oldRowId = rowid;
					if(_that.option.editType != 'cellClick')
						_that._setDataPosition(rowid);
					if(typeof(_onSelectRow) != "undefined" && _onSelectRow != null)
						_onSelectRow(rowid, status, e);
				}


			},
		     onPaging: function(pgButton){
		    	 _that._curPage = grid.jqGrid("getGridParam", "page");
				if(typeof(_onPaging) != "undefined" && _onPaging != null)
					_onPaging(pgButton);
		     }
		};

		if(this.option.editType == 'cellClick'){

			event.afterSaveCell = function(rowid, cellname, value, iRow, iCol){
				_that._setCellSave(rowid, cellname, value);
				if(typeof(_afterSaveCell) != "undefined" && _afterSaveCell != null)
					_afterSaveCell(rowid, cellname, value, iRow, iCol);

		     };

			event.onCellSelect = function(rowid, iCol, cellcontent, e){

				if(_that._oldRowId == rowid){
					if(typeof(_onCellSelect) != "undefined" && _onCellSelect != null)
						_onCellSelect(rowid, iCol, cellcontent, e);

					return;
				}

				_that._setDataPosition(rowid);

				if(typeof(_onCellSelect) != "undefined" && _onCellSelect != null)
					_onCellSelect(rowid, iCol, cellcontent, e);
			};
		}else if(this.option.editType == 'doubleClick'){
			event.ondblClickRow = function(rowid, iRow, iCol, e){
		    	if(_that.option.editType == "doubleClick")
		    		_that._setEditable(rowid, iRow, iCol, e);

				if(typeof(_ondblClickRow) != "undefined" && _ondblClickRow != null)
					_ondblClickRow(rowid, iRow, iCol, e);

		     };

			event.onCellSelect = function(rowid, iCol, cellcontent, e){

				if(this.editRowId != rowid)
		    		_that._setSave();

				if(typeof(_onCellSelect) != "undefined" && _onCellSelect != null)
					_onCellSelect(rowid, iCol, cellcontent, e);
			};
		}else if(this.option.editType == 'onClick'){

			event.onCellSelect = function(rowid, iCol, cellcontent, e){

				if(this.editRowId != rowid)
		    		_that._setSave();

		    	if(_that.option.editType == "onClick")
		    		_that._setEditable(rowid);

				if(typeof(_onCellSelect) != "undefined" && _onCellSelect != null)
					_onCellSelect(rowid, iCol, cellcontent, e);
			};
		}

		grid.jqGrid('setGridParam', event);

	},
	/**
	 * 데이터 바인딩을 위해 이벤트를 해제함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	detach: function(){
		var _onSelectRow = this._onSelectRow;
		var _onCellSelect = this._onCellSelect;
		var _ondblClickRow = this._ondblClickRow;
		var _afterSaveCell = this._afterSaveCell;
		var _onPaging = this._onPaging;

		grid.jqGrid('setGridParam', {
			onSelectRow: _onSelectRow,
			onCellSelect: _onCellSelect,
		    ondblClickRow: _ondblClickRow,
		    afterSaveCell: _afterSaveCell,
		    onPaging: _onPaging
		});

		this.grid = null;
		this.dataSet = null;
		this.editRowId = null;
		this._oldRowId = null;
		this._onSelectRow = null;
		this._ondblClickRow = null;
		this._afterSaveCell = null;
		this._onPaging = null;

	},
	/**
	 * 바인드 된 HTML Element에 데이터를 출력함
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	drow: function(isLoad){
		var grid = this.grid;
		var viewList = this.dataSet.view();
		var dataSet = this.dataSet;
		var that = this;
		this.isdrow = false;

		this.count = typeof(this.count) == "undefined" ? 0 : (this.count);

		this._oldRowId = null;

		var startTime = (new Date()).getTime();
		grid.parent().parent().find(this.emptyBox).remove();
		grid.clearGridData();  // 이전 데이터 삭제
		grid.removeData();
		this._showEmptyBox();

		grid.data("nextVal", 1);

		that.isdrow = true;

		var rowIds = [];
		var datas = [];

		for(var i=0;i<viewList.length;i++){
			if(that.isdrow == false)
				return;

			grid.data(""+grid.data("nextVal"), viewList[i]);


			datas.push($.extend(viewList[i].get(), {"hiddenRowId" : ""+grid.data("nextVal")}));


			grid.data("nextVal", grid.data("nextVal")+1);
		}
		//try{console.log("Create Datas Time : " + ((new Date()).getTime() - startTime));}catch(e){}
		grid.jqGrid('addRowData', "hiddenRowId", datas);
		//try{console.log("Drow Data Time : " + ((new Date()).getTime() - startTime));}catch(e){}

		if(grid.jqGrid("getGridParam", "pager") != "" && !isLoad){
			grid.jqGrid("setGridParam", "page", that._curPage);
			grid.jqGrid("setGridParam").trigger("reloadGrid");
		}else if(grid.jqGrid("getGridParam", "pager") != "" && isLoad){
			that._curPage = 1;
			grid.jqGrid("setGridParam", "page", that._curPage);
			grid.jqGrid("setGridParam").trigger("reloadGrid");
			that._setPosition();
		}else{
			that._setPosition();
		}

		//try{console.log("Reload Grid Time : " + ((new Date()).getTime() - startTime));}catch(e){}

	},
	/**
	 * 특정 DataSetRow가 변경 되었을때. 해당 Row의 데이터를 Grid에 출력함
	 * @param index(int)
	 * @param key(String)
	 * @param value(Object)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDrow: function(index, key, value){
		//var selrow = $( "#testList" ).getGridParam( "selrow" );
		var grid = this.grid;
		var gridParam = grid.jqGrid('getGridParam');

		if(typeof(key) == "undefined"){
			if(index  < 0 ){
				this._oldRowId = null;
				//grid.getGridParam( "selrow" , null);
				grid.jqGrid('setSelection',null);
			}else{
				var view = this.dataSet.view()[index];
				var datas = grid.data();

				for(var rowId in datas){
					if(datas[rowId] == view && this.editRowId != rowId){
						var selarrrow = gridParam.selarrrow;
						if(gridParam.multiselect && selarrrow.indexOf(rowId) == -1){
							grid.jqGrid('setSelection', rowId);
						}else if(!gridParam.multiselect){
							grid.jqGrid('setSelection', rowId);
						}

						grid.jqGrid('setRowData', rowId, view.get());
						return;
					}
				}
			}
		}else{
			var view = this.dataSet.view()[index];
			var datas = grid.data();
			var rowId = null;
			for(rowId in datas){
				if(datas[rowId] == view)
					break;
			}

			value = value === "" ? null : value;
			grid.jqGrid('setCell', rowId, key, value);

		}
	},
	/**
	 * 특정 DataSetRow가 추가 되었을때. 해당 Row의 데이터를 Grid에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @param privDataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posAdd: function(index, dataSetRow, privDataSetRow){
		var grid = this.grid;
		var datas = grid.data();

		this._showEmptyBox();

		if(typeof(privDataSetRow) == "undefined"){
			grid.data(""+grid.data("nextVal"), dataSetRow);
			grid.jqGrid('addRowData', grid.data("nextVal"), dataSetRow.get());
			grid.data("nextVal", grid.data("nextVal")+1);
			return;
		}

		for(var rowId in datas){
			if(datas[rowId] == privDataSetRow && this.editRowId != rowId){
				grid.data(""+grid.data("nextVal"), dataSetRow);
				grid.jqGrid('addRowData', grid.data("nextVal"), dataSetRow.get(), rowId);
				grid.data("nextVal", grid.data("nextVal")+1);
				//grid.jqGrid("setGridParam").trigger("reloadGrid");
			}
		}

		//this.drow();
	},
	/**
	 * 특정 DataSetRow가 삭제 되었을때. 해당 Row의 데이터를 HTML Element에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDel: function(index, dataSetRow){
		var grid = this.grid;
		var datas = grid.data();

		this._showEmptyBox();

		for(var rowId in datas){
			if(datas[rowId] == dataSetRow){
				var gridParam = grid.jqGrid("getGridParam");
				var iCol = gridParam.iCol;
				var iRow = gridParam.iRow;
				if(this.option.editType == 'cellClick')
					grid.jqGrid("restoreCell", iRow, iCol);
				grid.jqGrid('delRowData', rowId);
				break;
			}
		}
	},

	_showEmptyBox: function(){
		var grid = this.grid;
		var viewList = this.dataSet.view();
		var option = this.option;
		var isEmptyText = option.isEmptyText;

		grid.parent().parent().find(this.emptyBox).remove();
		if(viewList.length < 1){
			if(isEmptyText)
				grid.parent().parent().append(this.emptyBox);
		}
	},
	/**
	 * 선택된 Row의 위치를 DataSet의 위치와 동기화시킴.
	 * @param rowId(String)
	 * @param status(boolean)
	 * @param e(eventObject)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	_setDataPosition: function(rowId, status, e){
		this._setPosition(rowId);
		//this.grid.jqGrid('editRow',rowid, keys, oneditfunc, successfunc, url, extraparam, aftersavefunc,errorfunc, afterrestorefunc);
	},
	/**
	 * 선택된 Row를 에디터 모드로 변경함.
	 * @param rowId(String)
	 * @param iRow(boolean)
	 * @param iCol(boolean)
	 * @param e(eventObject)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	_setEditable: function(rowId, iRow, iCol, e){
		var _that = this;
		var grid = this.grid;
		this.editRowId = rowId;

		grid.jqGrid('editRow',rowId,{
			keys : true,
			url : "clientArray",
			aftersavefunc: function(rowId, flag, option){
				_that._setSave();
			}

		});
	},
	/**
	 * 에디터가 끝난후 데이터를 DataSet에 동기화함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	_setCellSave: function(rowid, cellname, value){
		var grid = this.grid;
		var dataSet = this.dataSet;
		var viewList = this.dataSet.view();

		var dataSetRow = grid.data(rowid);
		var pos = viewList.indexOf(dataSetRow);

		dataSet.set(pos, cellname, value);
	},
	/**
	 * 에디터가 끝난후 데이터를 DataSet에 동기화함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	_setSave: function(){
		var grid = this.grid;
		var dataSet = this.dataSet;
		var viewList = this.dataSet.view();
		var editRowId = this.editRowId;
		this.editRowId = null;

		if(this.option.editType == 'cellClick'){
			var gridParam = grid.jqGrid("getGridParam");
			var iCol = gridParam.iCol;
			var iRow = gridParam.iRow;
			try{
			grid.jqGrid("saveCell", iRow, iCol);

			}catch(e){};
		}else{
			if(editRowId == null)
				return;

			grid.jqGrid('saveRow',editRowId,{
				url : "clientArray"
			});

			var rowDatas = grid.jqGrid("getRowData", editRowId);
			var dataSetRow = grid.data(editRowId);
			for(var key in rowDatas){
				dataSetRow.set(key, rowDatas[key]);
			}

			dataSet._binder.posDrow(viewList.indexOf(dataSetRow));
		}
	},
	/**
	 * 선택된 Row의 위치를 DataSet의 위치와 동기화시킴.
	 * @param rowId(String)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	_setPosition: function(rowId){
		var grid = this.grid;
		var dataSet = this.dataSet;
		var viewList = this.dataSet.view();
		var selrow = typeof(rowId) == "undefined" ? grid.getGridParam( "selrow" ): rowId;
		var gridParam = grid.jqGrid('getGridParam');

		if(this.editRowId != rowId && !gridParam.multiselect)
			this._setSave();

		if(selrow == null){
			dataSet.setPosition(-1);
		}else{
			var dataSetRow = grid.data(selrow);
			if(dataSet.getPosition() != viewList.indexOf(dataSetRow))
				dataSet.setPosition(viewList.indexOf(dataSetRow));
		}
	}
};

/**
 * @class 데이터셋 Bind
 * @param form(HTMLFormElement)
 * @param dataSet(DataSet)
 * @return this{DataSet.Bind.Form}
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.Bind.Form = function(form, dataSet){
	this.form = this.obj = form;
	this.dataSet = dataSet;
	this.elms = [];
	this.isDrow = false;
};
DataSet.Bind.Form.isBind = function(obj){
	if(typeof(obj.tagName) != "undefined" && obj.tagName.toLowerCase() == "form")//obj instanceof HTMLFormElement)
		return true;
	return false;
};
DataSet.Bind.Form.prototype = {
	equals: function(obj){
		return this.obj == obj;
	},
	/**
	 * 데이터 바인딩을 위해 이벤트를 추가함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	attach: function(){
		var form = this.form;
		var inputs = form.getElementsByTagName("input");
		var textareas = form.getElementsByTagName("textarea");
		var selects = form.getElementsByTagName("select");
		var elms = this.elms = [];  //inputs.concat(textareas).concat(selects);
		//var pos = this.dataSet.getPosition();
		//var dataObj;// = this.dataSet.get(pos); //
		//var cols = []; //향후 컬럼 정보가 추가 되면 DataSetColumn으로 대체한다.;
		var _that = this;

		for(var i = 0 ; i < inputs.length ; i++)
			if(inputs[i].type != "button")elms.push(inputs[i]);
		for(var i = 0 ; i < selects.length ; i++)
			elms.push(selects[i]);
		for(var i = 0 ; i < textareas.length ; i++)
			elms.push(textareas[i]);

		/*for(var key in dataObj){
			cols.push(key);
		}*/

		/*for(var i = 0 ; i < elms.length ; i++){
			elm = elms[i];
			elmNm = elm.name;
			//if(cols.indexOf(elmNm) < 0) continue;
			$(elm).bind("change", function(e){_that._changedValue(e);});
		}*/
		//$(this.form).delegate("input, select, textarea", "change", function(e){_that._changedValue(e);});
		$(this.form).find("select").change(function(e){_that._changedValue(e);});
		//$(this.form).find("input, textarea").change(function(e){_that._changedValue(e);});
		$(this.form).find("input, textarea").on("propertychange change keyup paste input", function(e){_that._changedValue(e);});
	},
	/**
	 * 데이터 바인딩을 위해 이벤트를 해제함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	detach: function(){
		var _that = this;
		var elms = this.elms;

		for(var i = 0 ; i < elms.length ; i++){
			tagName = elms[i].tagName.toLowerCase();
			elm = elms[i];
			elmNm = elm.name;

			//$(this.form).undelegate("input, select, textarea", "change", function(e){_that._changedValue(e);});
		}
		//$(this.form).find(input, select, textarea").unchange(function(e){_that._changedValue(e);});
		$(this.form).find("select").change(function(e){_that._changedValue(e);});
		//$(this.form).find("input, textarea").change(function(e){_that._changedValue(e);});
		$(this.form).find("input, textarea").on("propertychange change keyup paste input", function(e){_that._changedValue(e);});
		this.form = null;
		this.dataSet = null;
		this.elms = null;
	},
	/**
	 * 바인드 된 HTML Element에 데이터를 출력함
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	drow: function(){
		var elms = this.elms;  //inputs.concat(textareas).concat(selects);
		var elm, elmNm;
		var pos = this.dataSet.getPosition();
		var dataObj;
		var cols = []; //향후 컬럼 정보가 추가 되면 DataSetColumn으로 대체한다.;

		this.isDrow = true;
		try{
			dataObj = this.dataSet.get(pos);
		}catch(e){
			dataObj = null;
			this.form.reset();
			return;
		}


		for(var key in dataObj){
			cols.push(key);
		}

		for(var i = 0 ; i < elms.length ; i++){
			tagName = elms[i].tagName.toLowerCase();
			elm = elms[i];
			elmNm = elm.name;
			if(cols.indexOf(elmNm) < 0) continue;

			if(dataObj != null)
				this._setValue(elm, dataObj[elmNm]);
			else
				this._setValue(elm, "");
		}
		this.isDrow = false;
	},
	/**
	 * 특정 DataSetRow가 변경 되었을때. 해당 Row의 데이터를 Form.child에 출력함
	 * @param index(int)
	 * @param key(String)
	 * @param value(Object)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDrow: function(index, key, value){
		var elms = this.elms;
		var cols = this.dataSet.getColumns(); //향후 컬럼 정보가 추가 되면 DataSetColumn으로 대체한다.
		var elm, elmNm;

		this.isDrow = true;
		if(typeof(key) == "undefined"){
			if(typeof(index) == "undefined" || this.dataSet.size() < 1){
				this.isDrow = false;
				return;
			}

			if(index < 0) index = 0;

			var dataObj = this.dataSet.get(index);
			if(cols != null){
				for(var i = 0 ; i < cols.length; i++){
					var col = cols[i].key;
					var elms = $(this.form).find("[name='" + col + "']");
					for(var j = 0 ; j < elms.length ; j++){
						this._setValue(elms[j], dataObj[col]);
					}
				}
			}else{
				cols = new Array();
				for(var key in dataObj){
					cols.push(key);
				}
				for(var i = 0 ; i < elms.length ; i++){
					elm = elms[i];
					elmNm = elm.name;

					this._setValue(elm, dataObj[elmNm]);
				}
			}

		}else{

			var elms = $(this.form).find("[name='"+key+"']");
			for(var i = 0 ; i < elms.length ; i++)
				this._setValue(elms[i], value);
		}
		this.isDrow = false;
	},
	/**
	 * 특정 DataSetRow가 추가 되었을때. 해당 Row의 데이터를 Form.child에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @param privDataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posAdd: function(index, dataSetRow){
	},
	/**
	 * 특정 DataSetRow가 삭제 되었을때. 해당 Row의 데이터를 HTML Element에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDel: function(index, dataSetRow){
	},
	/**
	 * 바인드 된 Element의 값이 변경 되었을 경우. 해당 Row의 데이터를 동기화함
	 * @param e(eventObject)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	_changedValue: function(e){
		if(this.form == null || this.isDrow){
			return;
		}

		var elm = e.target;
		var pos = this.dataSet.getPosition();
		var value = elm.value;
		var elmNm = elm.name;
		var type = elm.type.toLowerCase();

		if(pos < 0)
			return;
		else if(this.dataSet.get(pos).hasOwnProperty(elmNm) == false)
			return;

		if(e.target.tagName.toLowerCase() == "select"){
			var values = new Array();
			var options = e.target.options;
			for(var i = 0 ; i < options.length ; i++){
				if(options[i].selected)
					values.push(options[i].value);
			}
			this.dataSet.set(pos, elmNm, values.toString());
		}else if(type != "checkbox" && type != "radio"){
			if(this.dataSet.get(pos, elmNm) == value)
				return;

			if(elm.getAttribute("data-format")){	//date Format 임시처리
				var maskInput = $("<input>").val(value).mask(elm.getAttribute("data-format").replace(/[^9a*]/g, ""));
				value = maskInput.val();
				maskInput.trigger("unmask").remove();
			}

			this.dataSet.set(pos, elmNm, value);
		}else{
			var values = new Array();
			for(var i = 0 ; i < this.elms.length ; i++){
				if(this.elms[i].name == elmNm && this.elms[i].checked)
					values.push(this.elms[i].value);
			}
			this.dataSet.set(pos, elmNm, values.toString());
		}
	},
	/**
	 * 데이터셋의 값이 변경되었을 경우 바인드된 Element의 값을 동기화함.
	 * @param e(eventObject)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	_setValue: function(elm, value ){
		var tagName = elm.tagName.toLowerCase();
		if(tagName == "select" && elm.multiple ){
			var values = value.split(",");
			var options = elm.options;
			for(var i = 0 ; i < options.length ; i++){
				options[i].selected = false;

				for(var j = 0 ; j < values.length; j++){
					if(values[j] == options[i].value)
						options[i].selected = true;
				}
			}

			$(elm).trigger("change");

		}else if(tagName == "select" ){
			var oldIndex = elm.selectedIndex;
			gf_SelectedValue(elm, value);

			if(oldIndex != elm.selectedIndex)
				$(elm).trigger("change");
		}else if(elm.type == "radio"){
			if(elm.checked == (elm.value == value))
				return;
			elm.checked = (elm.value == value);

			if(elm.checked) $(elm).trigger("change");
		}else if(elm.type == "checkbox"){
			var values = value.split(",");
			if(elm.checked == (values.indexOf(elm.value) > -1))
				return;
			elm.checked = (values.indexOf(elm.value) > -1);
			if(elm.checked) $(elm).trigger("change");
		}else{
			if(elm.value === value)
				return;

			if(elm.getAttribute("data-format")){	//date Format 임시처리
				var maskInput = $("<input>").val(value).mask(elm.getAttribute("data-format"));
				value = maskInput.val();
				maskInput.trigger("unmask").remove();
			}

			elm.value = typeof(value) == "undefined" ? "" : value;
			$(elm).trigger("change");
		}
	}
};

/**
 * @class 데이터셋 Bind
 * @param form(HTMLSelectElement)
 * @param dataSet(DataSet)
 * @return this{DataSet.Bind.Select}
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.Bind.Select = function(select, dataSet, option){
	this.select = this.obj = select;
	this.dataSet = dataSet;
	this.option = option;
};
DataSet.Bind.Select.isBind = function(obj){
	if(typeof(obj.tagName) != "undefined" && obj.tagName.toLowerCase() == "select")//obj instanceof HTMLSelectElement)
		return true;
	return false;
};
DataSet.Bind.Select.prototype = {
	equals: function(obj){
		return this.obj == obj;
	},
	/**
	 * 데이터 바인딩을 위해 이벤트를 추가함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	attach: function(){
	},
	/**
	 * 데이터 바인딩을 위해 이벤트를 해제함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	detach: function(){
		this.select = null;
		this.dataSet = null;
		this.option = null;
	},
	/**
	 * 바인드 된 HTML Element에 데이터를 출력함
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	drow: function(){
		var valNm = this.option.val;
		var textNm = this.option.text;
		var defaultIndex = this.option.defaultIndex||0;
		var val, text;
		var options = this.select.options;

		options.length = 0; //options Clear
		for(var i = 0 ; i < this.dataSet.size(); i++){
			val = this.dataSet.get(i, valNm);
			text = this.dataSet.get(i, textNm);
			var option = new Option(text, val);
			options.add(option);
		}

		this.select.selectedIndex = defaultIndex;
	},
	/**
	 * 특정 DataSetRow가 변경 되었을때. 해당 Row의 데이터를 Select에 출력함
	 * @param index(int)
	 * @param key(String)
	 * @param value(Object)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDrow: function(index, key, value){
		var valNm = this.option.val;
		var textNm = this.option.text;
		var val, text;
		var option;

		if(index < 0) return;

		option = this.select.options[index];
		option.selected = true;

		if(typeof(key) == "undefined" && index > -1){

			val = this.dataSet.get(index, valNm);
			text = this.dataSet.get(index, textNm);
			option.value = val;
			option.text = text ;
		}else{
			if(valNm == key)
				option.value = value;
			else if(textNm == key)
				option.text = value ;
		}
	},
	/**
	 * 특정 DataSetRow가 추가 되었을때. 해당 Row의 데이터를 Select에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @param privDataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posAdd: function(index, dataSetRow){
		//this.drow();
		var valNm = this.option.val;
		var textNm = this.option.text;
		var val, text;
		var option = new Option();

		if(index < 0) return;

		this.select.options.add(option, index);

		val = this.dataSet.get(index, valNm);
		text = this.dataSet.get(index, textNm);
		option.value = val;
		option.text = text ;
	},
	/**
	 * 특정 DataSetRow가 삭제 되었을때. 해당 Row의 데이터를 HTML Element에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDel: function(index, dataSetRow){
		this.select.remove(index);
	}
};



/**
 * @class 데이터셋 Bind
 * @param grid(jQuery.jqGrid)
 * @param dataSet(DataSet)
 * @return this{DataSet.Bind.Grid}
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.Bind.SlickGrid = function(grid, dataSet, option){
	this.grid = this.obj = grid;
	this.dataSet = dataSet;
};

DataSet.Bind.SlickGrid.isBind = function(obj){
	try{
	if(obj.slickGridVersion == "2.1" )
		return true;
	}catch(e){}
	return false;
};
DataSet.Bind.SlickGrid.prototype = {

	// 이미 동일한 바인드 객체가 있는지 여부를 리턴함
	equals: function(obj){
		try{
			return this.obj.get(0) == obj.get(0);
		}catch(e){
			return false;
		}
	},
	/**
	 * 데이터 바인딩을 위해 이벤트를 추가함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	attach: function(){
		var grid = this.grid;
		var dataSet = this.dataSet;
		var _that = this;
		var copyManager = $(grid.getContainerNode()).data("grid_copy_manager");


		grid.onClick.subscribe(function(e,args){
			/*var pos = -1;
			if(args.row > -1)
				pos = dataSet.dataSetRowTofind(grid.getDataItem(args.row)["_dataSetRow"]);

			if(dataSet.getPosition() != pos)
				dataSet.setPosition(pos);*/
		});

		grid.onSelectedRowsChanged.subscribe(function(e,args,a,b,c){
			_that._setPosition(args.rows[0]);
			_that._oldRowId = args.rows[0];
		});
		/*grid.onSelectedRowsChanged.subscribe(function(e,args){
			var pos = -1;
			if(args.rows.length > 0)
				pos = dataSet.dataSetRowTofind(grid.getDataItem(args.rows[0])["_dataSetRow"]);

			if(dataSet.getPosition() != pos)
				dataSet.setPosition(pos);
		});*/
		// 클릭한 셀이 활성화 될때 발생 이벤트
		grid.onActiveCellChanged.subscribe(function(e,args){
		    return;
		});
		// 에디터후 저장 취소 이벤트
		grid.onBeforeCellEditorDestroy.subscribe(function(e,args){
		    return;
		});
		// 에디터 모드로 변경하기 직전 이벤트
		/*grid.onBeforeEditCell.subscribe(function(e,args){
		    return;
		});*/
		// 저장처리 시점 이벤트
		grid.onCellChange.subscribe(function(e,args){
			var field = grid.getColumns()[args.cell].field;
			var value = args.item[field];
			var pos = dataSet.dataSetRowTofind(grid.getDataItem(args.row)["_dataSetRow"]);
			dataSet.set(pos, field, value);
		    return;
		});


		grid.onSort.subscribe(function (e, args) {
			var sortCol = args.sortCol.field;
			var sorts = grid.getSortColumns();
			var sortAsc = true;
			for(var i = 0 ; i < sorts.length; i++){
				if(sorts[i].columnId == sortCol){
					sortAsc = sorts[i].sortAsc;
					break;
				}
			}

			dataSet.sort(sortCol, sortAsc);
		});

		copyManager.onPasteCells.subscribe(function(e, args) {
			var datas = grid.getData();
			var columns = grid.getColumns();
			var ranges = args.ranges[0];
			var fromCell = ranges.fromCell;
			var toCell = ranges.toCell;
			var fromRow = ranges.fromRow;
			var toRow = ranges.toRow;
			var colNms = [];

			for(var i = fromCell ; i <= toCell; i++)
				colNms[colNms.length] = columns[i].field;

			for(var i = fromRow ; i <= toRow ; i++ ){
				if(!datas[i]) continue;

				var data = datas[i];
				var pos = dataSet.dataSetRowTofind(data["_dataSetRow"]);
				for(var index in colNms){
					dataSet.set(pos, colNms[index], data[colNms[index]]);
				}
			}

		});
	},
	/**
	 * 데이터 바인딩을 위해 이벤트를 해제함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	detach: function(){

	},
	/**
	 * 바인드 된 HTML Element에 데이터를 출력함
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	drow: function(isLoad){
		var grid = this.grid;
		var viewList = this.dataSet.view();
		var dataSet = this.dataSet;
		var that = this;
		this.isdrow = false;


		var startTime = (new Date()).getTime();
		//grid.setData(dataSet);
		var data = [];
		var row = null;
		var dataSetRow = null;
		for(var i = 0 ; i < viewList.length; i++){
			dataSetRow = viewList[i];
			row = dataSetRow.get();
			row._dataSetRow = dataSetRow;
			data[data.length] = row;
		}
		//try{console.log("Create Datas Time : " + ((new Date()).getTime() - startTime));}catch(e){}
		grid.setData(data);
		//try{console.log("Set Datas Time : " + ((new Date()).getTime() - startTime));}catch(e){}
		grid.render();
		//try{console.log("Drow Data Time : " + ((new Date()).getTime() - startTime));}catch(e){}
	},
	/**
	 * 바인드 된 HTML Element에 데이터를 출력함
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	sort: function(isLoad){
		var grid = this.grid;
		var viewList = this.dataSet.view();
		var dataSet = this.dataSet;
		var that = this;
		this.isdrow = false;


		var startTime = (new Date()).getTime();
		//grid.setData(dataSet);
		var oldData = grid.getData();//체크박스 혹은 캐쉬
		var data = [];
		var row = null;
		var dataSetRow = null;
		for(var i = 0 ; i < viewList.length; i++){
			dataSetRow = viewList[i];
			for(var j = 0 ; j < oldData.length; j++){
				if(dataSetRow == oldData[j]._dataSetRow)
					break;
			}
			row = $.extend(oldData[j], dataSetRow.get());
			//row = dataSetRow.get();
			row._dataSetRow = dataSetRow;
			data[data.length] = row;
		}
		//try{console.log("Create Datas Time : " + ((new Date()).getTime() - startTime));}catch(e){}
		grid.setData(data);
		//try{console.log("Set Datas Time : " + ((new Date()).getTime() - startTime));}catch(e){}
		grid.render();
		//try{console.log("Drow Data Time : " + ((new Date()).getTime() - startTime));}catch(e){}
	},
	/**
	 * 특정 DataSetRow가 변경 되었을때. 해당 Row의 데이터를 Grid에 출력함
	 * @param index(int)
	 * @param key(String)
	 * @param value(Object)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDrow: function(index, key, value){
		//var selrow = $( "#testList" ).getGridParam( "selrow" );
		var grid = this.grid;
		//var rows = grid.getSelectedRows();
		var activeCell = grid.getActiveCell();
		var cell = activeCell == null? -1 : activeCell.cell;
		var row = activeCell == null? -1 : activeCell.row;

		if(typeof(key) == "undefined"){
			if(index  < 0 ){
				this._oldRowId = null;
				//grid.getGridParam( "selrow" , null);
				grid.resetActiveCell();
				grid.setSelectedRows([]);
			}else{
				var view = this.dataSet.view()[index];
				var datas = grid.getData();

				for(var i = 0; i< datas.length; i++){
					if(datas[i]["_dataSetRow"] == view){
						$.extend(datas[i], view.get());
						grid.updateRow(i);
						if(row != i) {
							grid.setActiveCell(i,cell);
							grid.setSelectedRows([i]);
						}
						return
					}
				}
			}
		}else{
			var view = this.dataSet.view()[index];
			var datas = grid.getData();
			var rowId = null;
			for(var i = 0; i< datas.length; i++){
				if(datas[i]["_dataSetRow"] == view){

					value = value === "" ? null : value;
					datas[i][key] = value;
					grid.updateRow(i);
					if(row != i) {
						grid.setActiveCell(i,cell);
						grid.setSelectedRows([i]);
					}
					return
				}
			}
		}
	},
	/**
	 * 특정 DataSetRow가 추가 되었을때. 해당 Row의 데이터를 Grid에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @param privDataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posAdd: function(index, dataSetRow, privDataSetRow){
		var grid = this.grid;
		var datas = grid.getData();

		if(index != 0 && typeof(privDataSetRow) == "undefined"){
			var row = dataSetRow.get();
			row["_dataSetRow"] = dataSetRow;
			datas.push(row);
			grid.invalidateRow(datas.length);
			grid.updateRowCount();
			grid.render();
			return;
		}

		var rowNum = index;
		/*for(var i = 0 ; i < datas.length ; i++){
			if(i == index){*/
				var row = dataSetRow.get();
				row["_dataSetRow"] = dataSetRow;
				datas.splice(rowNum, 0, row);
				while(rowNum < datas.length){
					grid.invalidateRow(rowNum);
					rowNum++;
				}
				grid.updateRowCount();
				grid.render();
				//return;
		/*	}
		}*/
	},
	/**
	 * 특정 DataSetRow가 삭제 되었을때. 해당 Row의 데이터를 HTML Element에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDel: function(index, dataSetRow){
		var grid = this.grid;
		var datas = grid.getData();
		//grid.resetActiveCell()


		for(var i = 0 ; i < datas.length ; i++){
			if(datas[i]["_dataSetRow"] == dataSetRow){
				grid.resetActiveCell();
				datas.remove(i);
				while(i < datas.length){
					grid.invalidateRow(i);
					i++;
				}
				grid.updateRowCount();
				grid.render();
				return;
			}
		}
	},

	_setPosition: function(rowId){
		var grid = this.grid;
		var dataSet = this.dataSet;
		var viewList = this.dataSet.view();
		var selrow = typeof(rowId) == "undefined" ? grid.getSelectedRows()[0]: rowId;

		/*if(this.editRowId != rowId && !gridParam.multiselect)
			this._setSave();*/
		//grid.getEditController().commitCurrentEdit()

		if(selrow == null){
			dataSet.setPosition(-1);
		}else{
			var dataSetRow = grid.getDataItem(selrow)._dataSetRow;
			if(dataSet.getPosition() != viewList.indexOf(dataSetRow))
				dataSet.setPosition(viewList.indexOf(dataSetRow));
		}
	},

	/**
	 * 에디터가 끝난후 데이터를 DataSet에 동기화함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	_setSave: function(){
		var grid = this.grid;
		grid.getEditController().commitCurrentEdit()
	}
};


/**
 * @class 데이터셋 Bind
 * @param grid(jQuery.jqGrid)
 * @param dataSet(DataSet)
 * @return this{DataSet.Bind.Grid}
 * @author Jun.
 * @since  2013-03-28
 * @version 1.0
 */
DataSet.Bind.Ax5Grid = function(grid, dataSet, option){
	this.grid = this.obj = grid;
	this.dataSet = dataSet;

	grid.setData(dataSet);
};

DataSet.Bind.Ax5Grid.isBind = function(obj){
	try{
	if(obj.name == "grid" )
		return true;
	}catch(e){}
	return false;
};
DataSet.Bind.Ax5Grid.prototype = {

	// 이미 동일한 바인드 객체가 있는지 여부를 리턴함
	equals: function(obj){
		try{
			return this.obj.get(0) == obj.get(0);
		}catch(e){
			return false;
		}
	},
	/**
	 * 데이터 바인딩을 위해 이벤트를 추가함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	attach: function(){
	},
	/**
	 * 데이터 바인딩을 위해 이벤트를 해제함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	detach: function(){
	},
	/**
	 * 바인드 된 HTML Element에 데이터를 출력함
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	drow: function(isLoad){
		this.grid.repaint();
	},
	/**
	 * 바인드 된 HTML Element에 데이터를 출력함
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	sort: function(owner){
		if(owner !== this.grid)
			this.grid.repaint();
	},
	/**
	 * 특정 DataSetRow가 변경 되었을때. 해당 Row의 데이터를 Grid에 출력함
	 * @param index(int)
	 * @param key(String)
	 * @param value(Object)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDrow: function(index, key, value, owner){
		var grid = this.grid;
		if(owner === this.grid)
			return;

		if(typeof(key) == "undefined"){
			if(index  < 0 ){
				grid.moveFocus(index);
			}else{
				grid.moveFocus(index);
			}
		}else{
			grid.setValue(index, key, value);
			//grid.moveFocus(index, key);
		}
	},
	/**
	 * 특정 DataSetRow가 추가 되었을때. 해당 Row의 데이터를 Grid에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @param privDataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posAdd: function(index, dataSetRow, privDataSetRow){
		this.grid.addRow(this.dataSet.getViewAll()[index], index, {bind: true});
	},
	/**
	 * 특정 DataSetRow가 삭제 되었을때. 해당 Row의 데이터를 HTML Element에 출력함
	 * @param index(int)
	 * @param dataSetRow(DataSet.DataSetRow)
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	posDel: function(index, dataSetRow){
		this.grid.removeRow(index, {bind: true});
	},

	_setPosition: function(rowId){
	},

	/**
	 * 에디터가 끝난후 데이터를 DataSet에 동기화함.
	 * @author Jun.
	 * @since  2013-03-28
	 * @version 1.0
	 */
	_setSave: function(){
		var grid = this.grid;
		//grid.getEditController().commitCurrentEdit()
	}
};