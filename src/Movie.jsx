import React, { useState } from 'react'

function Movie() {
    const[movie,setMovie]=useState("")
    const[data,setData]=useState(null);
    const[loading,setloading]=useState(false);
    const API_KEY='4e4a798b'
    async function searchMovie(){
        try{
            setloading(true);
            const response=await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&t=${movie}`)
            const result=await response.json();
            setData(result);
        }catch(error){
            console.log(error);
            
        }
        setloading(false)
        
    }

  return (
    <div className=''>
      <div className='d-flex justify-content-center my-5 gap-4'>
        <input type="text" placeholder='Enter a movie name' className='rounded border border-3 border-danger'
        value={movie} onChange={(e)=>setMovie(e.target.value)} />
        <button className='bg-danger text-black rounded'onClick={searchMovie}>Search</button>

      </div>
      <div className='d-flex justify-content-center align-items-center'>
         {data && (<div style={{minHeight:"500px",  width:"500px"}} className='bg-danger rounded my-5'>
       {data.Poster!=="N/A" && (<div className='d-flex justify-content-center my-2'><img src={data.Poster} alt={data.Title} style={{height:"300px", width:"300px"}} className='rounded '  /></div>)}
       <h4 className='text-black text-center fw-bold'>{data.Title}</h4>
       <p className='text-black text-center'>{data.Ratings&&data.Ratings.length>0?data.Ratings[0].Value
       :"No Rating Available"}</p>
       <p className='text-black text-center'>{data.Year}</p>
       <p className='text-black text-center'>{data.Runtime}</p>
       <p className='text-black text-center'>{data.Genre}</p>
       <p className='text-black text-center'>{data.Director}</p>
       <p className='text-black text-center'>{data.Plot}</p>



      </div>)}
      </div>
    

    </div>
   
   
  )
}

export default Movie
