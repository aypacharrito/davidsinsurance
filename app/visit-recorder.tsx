"use client";
import {useEffect} from "react";
import {recordVisit} from "../lib/visit-source";

export function VisitRecorder(){
  useEffect(recordVisit,[]);
  return null;
}
