package idr.basis.core.mvc.context;

import java.util.HashMap;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import idr.basis.core.CoreChnls;
import idr.basis.core.dataset.io.DSReader;
import idr.basis.core.dataset.io.DSWriter;
import idr.basis.core.mvc.BqsDSAccessor;

/**
 *
 * @author IDR
 *
 */
public class BqsRequestContext {

    private CoreChnls bqsChnlType;

    private boolean isBqsRequest;

    private DSReader reader;

    private DSWriter writer;

    private BqsDSAccessor accessor;

    private HttpServletRequest httpServletRequest;

    private HttpServletResponse httpServletResponse;

    private Map<String, Object> namedParameter = new HashMap<String, Object>();

    /**
     *
     * @return
     */
    public boolean isBqsRequest(){
        return isBqsRequest;
    }

    /**
     *
     * @param isBqsRequest
     */
    public void setBqsRequest(boolean isBqsRequest){
        this.isBqsRequest = isBqsRequest;
    }

    /**
     *
     * @return
     */
    public DSReader getDSReader(){
        return reader;
    }

    /**
     *
     * @param reader
     */
    public void setDSReader(DSReader reader){
        this.reader = reader;
    }

    /**
     *
     * @return
     */
    public DSWriter getDSWriter(){
        return writer;
    }

    /**
     *
     * @param writer
     */
    public void setDSWriter(DSWriter writer){
        this.writer = writer;
    }

    /**
     *
     * @return
     */
    public BqsDSAccessor getDSAccessor(){
        return accessor;
    }

    /**
     *
     * @param accessor
     */
    public void setDSAccessor(BqsDSAccessor accessor){
        this.accessor = accessor;
    }

    /**
     *
     * @return
     */
    public HttpServletRequest getHttpServletRequest(){
        return httpServletRequest;
    }

    /**
     *
     * @param httpServletRequest
     */
    public void setHttpServletRequest(HttpServletRequest httpServletRequest){
        this.httpServletRequest = httpServletRequest;
    }

    /**
     *
     * @return
     */
    public HttpServletResponse getHttpServletResponse(){
        return httpServletResponse;
    }

    /**
     *
     * @param httpServletResponse
     */
    public void setHttpServletResponse(HttpServletResponse httpServletResponse){
        this.httpServletResponse = httpServletResponse;
    }

    /**
     *
     * @return
     */
    public CoreChnls getBqsChnlType(){
        return bqsChnlType;
    }

    /**
     *
     * @param bqsChnlType
     */
    public void setBqsChnlType(CoreChnls bqsChnlType){
        this.bqsChnlType = bqsChnlType;
    }

    /**
     *
     * @param key
     * @param value
     * @return
     */
    public BqsRequestContext addNamedParameter(String key, Object value){
        this.namedParameter.put(key, value);
        return this;
    }

    /**
     *
     * @param key
     * @return
     */
    public Object getNamedParameter(String key){
        return this.namedParameter.get(key);
    }
}
