'use client';

import { useState, useEffect } from "react";
import { MdContentCopy } from "react-icons/md";
import { BsLock, BsUnlock } from "react-icons/bs";

const generateHexColor = () =>
{
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}


export default function PaletteGeneratorPage()
{

    const [palette, setPalette] = useState<{color: string, locked: boolean}[]>([]);

    const [chosenColor, setChosenColor] = useState<string>('');

    const [action, setAction] = useState<string>('');



    const clearAction = (duration = 2000) => {

        setTimeout(() => {

            setAction('');

        }, duration);

    }


    const handleGeneratePalette = (nbColors: number = 11) =>
    {
        let newPalette: {color:string, locked: boolean}[] = [];


        if (palette.length)
        {
            const lockedColors = palette.filter(x => x.locked === true);

            newPalette = palette.map( x => !x.locked ? {color: generateHexColor(), locked: false} : x);

        } else {

            for (let i=0; i<nbColors; i++) {

                newPalette.push( {color: generateHexColor(), locked: false} );

            }

        }

        setPalette(newPalette);

    };


    useEffect(() => {

        handleGeneratePalette();

    }, []);


    const handleCopy = (colorToCopy: string) => {

        navigator.clipboard.writeText(colorToCopy);

        setAction('copy');

        setChosenColor(colorToCopy);

        clearAction();

    }


    const handleLockState = (color: string, locked: boolean) => {
        
        let idx = palette.findIndex(x => x.color === color);

        let newPalette = palette;

        if (idx || idx === 0) {

            newPalette[idx].locked = locked;

            setAction(locked ? 'lock' : 'unlock');

            setChosenColor(color);

            /**
             * setPalette(newPalette); tidak akan memicu render ulang karena react masih menganggap array yang di-assign masih array yang sama.
             * Untuk mengatasi hal ini, bisa digunakan spread operator agar array dibentuk ulang menjadi array baru setPalette([...newPalette]);.
             */

            setPalette([...newPalette]);


        clearAction();

        } else {

            console.log('Warna yang hendak dikunci tidak ditemukan.');

        }

    }





    return(

        <main className="min-h-screen flex flex-col justify-center items-center">

            <div className="text-center">

                <h1 className="text-5xl font-bold">Generator Palette Warna</h1>

                <p className="my-8">Klik tombol untuk mendapatkan kombinasi warna baru</p>

            </div>

            <button type="button" className="cursor-pointer px-6 py-3 rounded-4xl bg-blue-600 text-white text-lg font-semibold hover:bg-blue-700 hover:scale-105 transition-transform mb-8" onClick={() => handleGeneratePalette()}>Generate Palette</button>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-10 gap-x-4 gap-y-8">


                {
                    palette.map((pal, index) => (

                        <div key={index}>

                            <div className="w-32 h-48 rounded-lg shadow-lg relative" style={{ backgroundColor: pal.color }}>


                                <MdContentCopy onClick={() => handleCopy(pal.color)} className="absolute top-1 right-1 bg-slate-600 text-white h-5 w-5 p-0.5 rounded-sm" />

                                {
                                    pal.locked && <BsLock onClick={ () => handleLockState(pal.color, false) } className="absolute top-7 right-1 bg-slate-600 text-white h-5 w-5 p-0.5 rounded-sm" />
                                }

                                {
                                    !pal.locked && <BsUnlock onClick={ () => handleLockState(pal.color, true) } className="absolute top-7 right-1 bg-slate-600 text-white h-5 w-5 p-0.5 rounded-sm" />

                                }                                

                                {
                                    action && pal.color === chosenColor && <div className="bg-slate-600 absolute top-3 left-3 py-1 px-2 rounded-md">{action === 'copy' ? "Disalin!" : action === 'lock' ? "Dikunci!" : "Dibuka!"}</div>
                                }
                                
                            </div>

                            <p className="text-center text-white text-sm rounded-md px-2 py-1 mt-2 font-mono bg-slate-800">{pal.color}</p>

                        </div>

                    ))
                }

            </div>
            
        </main>
    );
}