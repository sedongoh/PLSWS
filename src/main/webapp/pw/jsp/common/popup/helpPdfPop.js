
$(function () {
       var filePath = "/help/WO0501.pdf";

       function Num(num) {
           var num = num;

           return function () {
               return num;
           }
       };

       function renderPDF(url, canvasContainer, options) {
           var options = options || {
                   scale: 1.5
               },          
               func,
               pdfDoc,
               def = $.Deferred(),
               promise = $.Deferred().resolve().promise(),         
               width, 
               height,
               makeRunner = function(func, args) {
                   return function() {
                       return func.call(null, args);
                   };
               };

           function renderPage(num) {          
               var def = $.Deferred(),
                   currPageNum = new Num(num);
               pdfDoc.getPage(currPageNum()).then(function(page) {
                   var viewport = page.getViewport(options.scale);
                   var canvas = document.createElement('canvas');
                   var ctx = canvas.getContext('2d');
                   var renderContext = {
                       canvasContext: ctx,
                       viewport: viewport
                   };

                   if(currPageNum() === 1) {                   
                       height = viewport.height;
                       width = viewport.width;
                   }

                   canvas.height = height;
                   canvas.width = width;

                   canvasContainer.appendChild(canvas);

                   page.render(renderContext).then(function() {                                        
                       def.resolve();
                   });
               })

               return def.promise();
           }

           function renderPages(data) {
               pdfDoc = data;

               var pagesCount = pdfDoc.numPages;
               for (var i = 1; i <= pagesCount; i++) { 
                   func = renderPage;
                   promise = promise.then(makeRunner(func, i));
               }
           }

           PDFJS.disableWorker = true;
           PDFJS.getDocument(url).then(renderPages);       
       };

       var body = document.getElementById("body");
       renderPDF(filePath, body);

var currPage = 1; //Pages are 1-based not 0-based
var numPages = 0;
var thePDF = null;

//This is where you start
PDFJS.getDocument(url).then(function(pdf) {

           //Set PDFJS global object (so we can easily access in our page functions
           thePDF = pdf;

           //How many pages it has
           numPages = pdf.numPages;

           //Start with first page
           pdf.getPage( 1 ).then( handlePages );
});



function handlePages(page)
{
       //This gives us the page's dimensions at full scale
       var viewport = page.getViewport( 1 );

       //We'll create a canvas for each page to draw it on
       var canvas = document.createElement( "canvas" );
       canvas.style.display = "block";
       var context = canvas.getContext('2d');
       canvas.height = viewport.height;
       canvas.width = viewport.width;

       //Draw it on the canvas
       page.render({canvasContext: context, viewport: viewport});

       //Add it to the web page
       document.body.appendChild( canvas );

       //Move to next page
       currPage++;
       if ( thePDF !== null && currPage <= numPages )
       {
           thePDF.getPage( currPage ).then( handlePages );
       }
}
});
