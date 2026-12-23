"use client";
import { useLang } from "../../context/language";
import * as th from "./content";
import * as en from "./content.en";

const CONTENT = { th, en };

// The home page copy in the current language.
export const useContent = () => CONTENT[useLang().lang];
