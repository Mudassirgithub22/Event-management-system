"use client";  
import { useRef, useState } from 'react';
import Datetime from 'react-datetime';
import './Event.css';
import  '@fortawesome/react-fontawesome';
import { data } from 'react-router-dom';
import { Sarabun } from 'next/font/google';


export default function ems(){

    const [eventname ,seteventname]=useState("");
    const [date,setdate]=useState("");
    const [event,setevent]=useState<any[]>([])
    const [deleteevent,setdeleteevent]=useState<any[]>([])
    const [search , setsearch ]=useState<any[]>([])
    const [activeindex,setactiveindex]=useState(null)
    
    const [showform, setform]=useState(false);
    const getevent=(event:any)=>{
         seteventname(event.target.value);
         
         localStorage.setItem("Event name", eventname)
    } 
     const getdate=(value:any)=>{
       let finalValue = "";
         if (typeof value === "string") {
          finalValue = value; // user typed
        } else { 
        finalValue = value.format("YYYY-MM-DD HH:mm"); // calendar selection
       }
        setdate(finalValue);
        localStorage.setItem("Event date", finalValue)
     }    
    console.log(search);

    const addevent=()=>{
    const newevent={name:eventname, date:date}
    setevent([...event,newevent]);
    setdeleteevent(event)
    }
    const deleteev=(index:any)=>{
      const copy=[...event]
      copy.splice(index,1)
      setevent(copy)
    }
    // const addclass=(i:number)=>{
    //   setactiveindex(i);
    // }
     
    const searchevent=(e:any)=>{
      setsearch(e.target.value);
      console.log(search)
      
          }
//      const findevent=()=>{
//        for(let i=0; i<event.length; i++){
//       if (search[i]===eventname[i]){
//         alert("Found");       
//         addclass(1);     
//              break;
             
//             }
//       else{
//         alert("Not Found Event")
//         break;
//       } 
//   }
// }
 
    return(
        <>    
        <div className="outer-div"> 
            <div className='nav-bar'>
                <div className='first-heading'>
                <h2 className='text-black font-bold'>Events Management system</h2>
                </div>
                {/* <div className='search-bar'>
                  <input onChange={(e)=>searchevent(e)} type='text' placeholder='Event Search'/>
               <button onClick={findevent}>Search</button> 
                </div>  */}
                <button className='create-event' onClick={()=>{setform(true)}}>create event</button>  
            </div>
            <div className='heading-sec'>
            <h2>Create Events Here </h2> 
            </div>
            <div className='inner-cont'>
            {event.map((item,index)=>(
              <div key={index}  className={`event-box ${activeindex===index? "box active":"" }`}>
                <p>{item.name}</p>
                <p>{item.date}</p>
                <button onClick={()=>deleteev(index)}>Delete</button>
              </div> 
             ))}
              </div>
            {showform && (
            <div className='overlay'>
              <div className=' event-form'>
        <h2 className="">Event Form</h2>
        
          <label className="">Event Name</label>
          <input onChange={(e)=>getevent(e)} type="text" className="modal"/>
         
        <label className="">Date</label>
        <Datetime onChange={(value)=>getdate(value)} className='datetime'/>  
          <div className='btn-section'>
        <button className='' onClick={addevent}>Add Event</button>      
          <button 
            className="close-btn"
            onClick={() => setform(false)}>
            Close Form 
          </button>
          </div>   
        </div> 
        </div> 
      )}
        </div>
        </>       
    )

  }
