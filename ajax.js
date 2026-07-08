 let FetchBtn = document.getElementById("FetchBtn");
 let spinner = document.getElementById("spinner");
 FetchBtn.addEventListener('click' , ButtonFetchHandeler);
  function ButtonFetchHandeler(){
     console.log("Fetch Button is click ");
    // instantiate an xhr object
     const xhr = new XMLHttpRequest();
     // open the object
     xhr.open('Get' ,'Diksha.txt' ,true )
     // what  to do when request is in progress
     xhr.onprogress = function(){
      spinner.style.display = "block";
      
      console.log("ON progress");
     }
 
    //  ******** About ready state change ********

    //  xhr.onreadystatechange = function(){
    //   console.log("Ready state is " , xhr.readyState);
    //  }

    
//  value	State	Description
// 0	UNSENT	Client has been created. open() not called yet.
// 1	OPENED	open() has been called.
// 2	HEADERS_RECEIVED	send() has been called, and headers and status are available.
// 3	LOADING	Downloading; responseText holds partial data.
// 4	DONE	The operation is complete.

// ****************** >>>>>>>>>>><<<<<<<<<<******************



     // what to do when response is ready 
   xhr.onload = function (){

    setTimeout(()=>{
        spinner.style.display = "none";
      },5000)
    if(this.status == 200)
    {
      console.log("success full");
    }
    else {
      console.log("some error occur");
    }
    console.log( this.responseText)
  };
   // send 
   xhr.send();
  }