"use client";
import { useEffect, useState } from "react";
import { JourneyScene } from "@/components/Scene";
import { Header } from "@/components/Header";
import { JourneySections } from "@/components/Sections";

export default function Home(){
  const [progress,setProgress]=useState(0);
  useEffect(()=>{const onScroll=()=>{const h=document.documentElement.scrollHeight-window.innerHeight; setProgress(h>0?window.scrollY/h:0)}; onScroll(); window.addEventListener('scroll',onScroll,{passive:true}); return()=>window.removeEventListener('scroll',onScroll)},[]);
  return <>
    <JourneyScene progress={progress}/>
    <div className="grid-bg"/><div className="noise"/>
    <Header/>
    <JourneySections/>
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 panel rounded-full px-4 py-2 text-xs text-white/55 hidden md:block">Scroll depth: {Math.round(progress*100)}%</div>
  </>
}
