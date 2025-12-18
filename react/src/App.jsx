import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from 'axios'
import './App.css'

function App() {
  const [data, setData] = useState([])
  const url = "https://retoolapi.dev/WCTMk4/data"
  useEffect(() => {
    getData()
  }, [])


  const getData = async () => {
    try {
      const response = await axios.get(url)
      setData(response.data)
      console.log(response.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

 const postData = async () => {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        
      },
      method: 'POST'
    } 

    try {
      const newData = { "Toke": "1234567890",
    "Aktiv": "false",
    "Szekhely": "Székelyföld",
    "Megnevezes" : "Új Cég"}
      const response = await axios.post(url, newData,config)
      console.log("Posted")
      setData(prev => [...prev, response.data])
      console.log(response.data)
    } 
    catch (error) {
      console.error('Error posting data:', error)
    }
  }

  const deleteData = async (id) => {
    try {
      await axios.delete(`${url}/${id}`)
      console.log("Deleted")
      setData(prev => prev.filter(item => item.id !== id))
    } catch (error) {
      console.error('Error deleting data:', error)
    }
  }

  const updateData = async (id) => {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        
      },
      method: 'PUT'
    }

    try {
      const updatedData = { "Toke": "0987654321",
    "Aktiv": "true",
    "Szekhely": "Budapest",
    "Megnevezes" : "Frissített Cég"}
      const response = await axios.put(`${url}/${id}`, updatedData, config)
      console.log("Updated")
      setData(prev => prev.map(item => item.id === id ? response.data : item))
      console.log(response.data)
    } catch (error) {
      console.error('Error updating data:', error)
    }
  }
  return (
    <>
      <button onClick={getData}>Get Data</button>
      <button onClick={postData}>Post Data</button>
      <button onClick={()=>updateData(46)}>Update Data</button>
      <button onClick={()=>deleteData(45)}>Delete Data</button>
    </>
  )
}

export default App
