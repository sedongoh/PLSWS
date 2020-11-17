package com.bplus.wp.common.service;

import idr.extend.iam.UserInfo;
import idr.extend.query.CommonDao;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.bplus.wp.wk.service.WkPrcssDtlService;

import java.util.List;
import java.util.Map;

/**
 * Created by bequs on 2017-03-09.
 */
@Service
public class CommonLinkService {
	/**
	 * Variable declaration for log proceeding
	 */
	private static final Logger logger = LoggerFactory
			.getLogger(WkPrcssDtlService.class);

	/**
	 * (dao) Personal for DB treatment
	 */
	@Autowired
	@Qualifier("mainDB")
	private CommonDao dao;

	/**
	 * 자재 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWorkMatPup(Map<String, Object> data) {
		return dao.queryForMapList("commonLink.retrieveWorkMatPup", data);
	}

	/**
	 * 인력 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveWorkManPup(Map<String, Object> data) {
		return dao.queryForMapList("commonLink.retrieveWorkManPup", data);
	}

	/**
	 * 공정 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveProcessMstrPup(Map<String, Object> data) {
		return dao.queryForMapList("commonLink.retrieveProcessMstrPup", data);
	}


	/**
	 * 리비전 Retrieve
	 *
	 * @return List<Map<String, Object>>
	 */
	public List<Map<String, Object>> retrieveRevisionMstrPup(Map<String, Object> data) {
		return dao.queryForMapList("commonLink.retrieveRevisionMstrPup", data);
	}

}