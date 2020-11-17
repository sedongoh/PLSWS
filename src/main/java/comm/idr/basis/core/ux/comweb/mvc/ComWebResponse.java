package idr.basis.core.ux.comweb.mvc;

import java.util.List;

import org.springframework.web.servlet.ModelAndView;

import idr.basis.core.dataset.DS;
import idr.basis.core.mvc.adaptor.AbstractBqsResponse;
import idr.basis.core.ux.comweb.dataset.ComWebDS;

/**
 *
 * @author IDR
 *
 */
public class ComWebResponse extends AbstractBqsResponse {

    private ModelAndView modelAndView = new ModelAndView();

    
    public void setViewName(String viewName){
        modelAndView.setViewName(viewName);
    }

    
    public ModelAndView getModelAndView(){
        return modelAndView;
    }

    
    public <E> void set(String datasetId, E bean){
        super.set(datasetId, bean);
        modelAndView.addObject(datasetId, bean);
    }

    
    public <E> void setList(String datasetId, List<E> listOfModel){
        super.setList(datasetId, listOfModel);
        modelAndView.addObject(datasetId, listOfModel);
    }

    
    public DS createUxDS(String datasetId){
        return new ComWebDS(datasetId);
    }
}
