function random(){
    var randomNumber = Math.floor(Math.random() * 36) + 1;
    var imgName = "schatzi_" + randomNumber + ".jpg";
    document.querySelector("img").src="SchatziImgs" + "/" + imgName ;
    }

