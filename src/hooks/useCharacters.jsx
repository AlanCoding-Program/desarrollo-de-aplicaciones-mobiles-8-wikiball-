import { useState, useEffect } from "react"

export default function useCharacters() {
    const [url, setUrl] = useState("https://dragonball-api.com/api/characters?limit=10")
    const [data, setData] = useState([])
    
    const [nextPage, setNextPage] = useState("")
    const [previousPage, setPreviousPage] = useState("")
    
    const [allCharacters, setAllCharacters] = useState([])


    useEffect(() => {
        const fetchData = async () => {
        const dato = await fetch(url)
        const res = await dato.json()
        
        setData(res.items)
        setNextPage(res.links.next)
        setPreviousPage(res.links.previous)
    }
    fetchData()
   }, [url])
   
   useEffect(() => {
       const fetchAllCharacters = async () => {
       const dato = await fetch("https://dragonball-api.com/api/characters?limit=1000")
       const res = await dato.json()
       
       setAllCharacters(res.items)
    }
    fetchAllCharacters()
   }, [])

   return {
    data,
    allCharacters,
    nextPage,
    previousPage,
    setUrl
  }

}
