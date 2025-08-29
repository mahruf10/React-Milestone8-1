

const getstorelist=()=>{
    const storeliststr=localStorage.getItem('read-list')
    if(storeliststr){
        const storelist=JSON.parse(storeliststr)
        return storelist;
    }
    else{
        return [];
    }
}



const addtostorelist=(id)=>{
const storelist=getstorelist();
if(storelist.includes(id)){
    alert('already exists')
}else{
    storelist.push(id);
    const storeliststr=JSON.stringify(storelist)
    localStorage.setItem('read-list',storeliststr)
}

}
const getfromwishlist=()=>{
    const wishstr=localStorage.getItem('wish-list')
    if(wishstr){
       const storewishlist=JSON.parse(wishstr)
        return storewishlist;
    }else{
        return [];
    }
}


const Adtomarklist=(id)=>{
    const adtowish=getfromwishlist();
    if(adtowish.includes(id)){
        alert('already exits')
    }else{
        adtowish.push(id)
        const setwishstr=JSON.stringify(adtowish);
        localStorage.setItem('wish-list',setwishstr)
    }
}
export{addtostorelist,getstorelist,Adtomarklist,getfromwishlist}