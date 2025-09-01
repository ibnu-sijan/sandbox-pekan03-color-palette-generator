'use client';

import { useState, useEffect } from "react";
import { MdContentCopy } from "react-icons/md";
import { MdLockOpen } from "react-icons/md";
import { MdLockOutline } from "react-icons/md";

const generateHexColor = () =>
{
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}


export default function PaletteGeneratorPage()
{

    const [palette, setPalette] = useState<string[]>([]);

    const [copiedColor, setCopiedColor] = useState<string>('');

    const [notifVisible, setNotifVisible] = useState<boolean>(false);


    const handleGeneratePalette = () =>
    {
        
        const newPalette = [
            generateHexColor(),
            generateHexColor(),
            generateHexColor(),
            generateHexColor(),
            generateHexColor(),
            generateHexColor(),
            generateHexColor(),
            generateHexColor(),
            generateHexColor(),
            generateHexColor(),
            generateHexColor()
        ];

        setPalette(newPalette);
    };


    useEffect(() => {

        handleGeneratePalette();

    }, []);


    const handleCopy = (colorToCopy: string) => {

        navigator.clipboard.writeText(colorToCopy);

        setCopiedColor(colorToCopy);

        setNotifVisible(true);

        setTimeout(() => {
            setNotifVisible(false);
        }, 2000);

    }


    return(
        <main className="min-h-screen flex flex-col justify-center items-center">
            <div className="text-center">
                <h1 className="text-5xl font-bold">Generator Palette Warna</h1>
                <p className="my-8">Klik tombol untuk mendapatkan kombinasi warna baru</p>
            </div>

            <button type="button" className="cursor-pointer px-6 py-3 rounded-4xl bg-blue-600 text-white text-lg font-semibold hover:bg-blue-700 hover:scale-105 transition-transform mb-8" onClick={handleGeneratePalette}>Generate Palette</button>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-10 gap-x-4 gap-y-8">
                {
                    palette.map((color, index) => (

                        <div key={index}>
                            <div className="w-32 h-48 rounded-lg shadow-lg relative" style={{ backgroundColor: color }}>
                                <MdContentCopy onClick={() => handleCopy(color)} className="absolute top-1 right-1 bg-slate-600 text-white h-5 w-5 p-0.5 rounded-sm" />
                                {
                                    notifVisible && color === copiedColor && <div className="bg-slate-600 absolute top-3 left-3 py-1 px-2 rounded-md">Disalin!</div>
                                }
                                
                            </div>
                            <p className="text-center text-white text-sm rounded-md px-2 py-1 mt-2 font-mono bg-slate-800">{color}</p>
                        </div>

                    ))
                }
            </div>
        </main>
    );
}