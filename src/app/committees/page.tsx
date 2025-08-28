"use client"

import Link from "next/link";
import { useEffect, useState } from "react";



export default function Committees() {

  const [committees, setCommittees] = useState<any[]>([])

  // useEffect(() => {
  //   fetch("http://127.0.0.1:8002/api/committees")
  //     .then(res => res.json())
  //     .then(data => setCommittees(data.committees))
  // }, [])
  


useEffect(() => {
  fetch("http://127.0.0.1:8002/api/committees")
    .then(res => {
      if (!res.ok) {
        // If status code is not 2xx
        throw new Error(`HTTP error! Status: ${res.status}`)
      }
      return res.json() // Only parse JSON if status is OK
    })
    .then(data => setCommittees(data.committees))
    .catch(err => {
      console.error("Failed to fetch committees:", err)
    })
}, [])

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Committees Page</h1>
      <ul>
        {committees.map(c => (
          <li key={c.id}>
            <strong>{c.title}</strong> - {c.type}
          </li>
        ))}
      </ul>
    </main>
  )
}