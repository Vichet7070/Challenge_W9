function Challenge1(Width, height) {
    if(Width>0 && height>0){ 
        for (let i = 0; i < height; i++) {
            let row = "";
            for (let j = 0; j < Width; j++) {
                row += "* ";
            }
            console.log(row);
        }
    }else{
        console.log("Invalid empty");
    }
}
Challenge1(3, 5);