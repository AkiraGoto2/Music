import Image from "next/image"
import cover from "../public/Rectangle 4.jpg"
import { Title } from "../shared"
import { Cover } from "../shared"
import { Duration } from "../shared"
import { Artist } from "../shared"
import play from "../public/playgreen.svg"
import secondsToMMSS from "@/app/utils/secondsToMMSS"

export const Song = (track) =>{
    const {id, src, preview, duration, title, artists} = track;

    const formatedDuration = secondsToMMSS(duration)
    
    return(
            <div className="flex gap-3 bg-[#53575B] rounded-xl p-3 items-center justify-between">

                <div className="flex items-center gap-3"> 

                    <Cover children={preview} />

                <div className="flex flex-col items-start"> 

                    <Title>{title}</Title> 
                    <Artist>{artists}</Artist>
                </div>

            </div>

            <div className="flex items-center gap-3">
                <button>
                    <i className="bi bi-play-fill">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-heart-fill" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/>
                        </svg>
                    </i>
                </button>

                <Duration>{formatedDuration}</Duration>
                
                <button>
                    <i className="bi bi-play-fill">
                        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" fill="#86C232" className="bi bi-play-circle-fill" viewBox="0 0 16 16">
                            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M6.79 5.093A.5.5 0 0 0 6 5.5v5a.5.5 0 0 0 .79.407l3.5-2.5a.5.5 0 0 0 0-.814z"/>
                        </svg>
                    </i>

                    {/* <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pause-circle-fill" viewBox="0 0 16 16">
                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M6.25 5C5.56 5 5 5.56 5 6.25v3.5a1.25 1.25 0 1 0 2.5 0v-3.5C7.5 5.56 6.94 5 6.25 5m3.5 0c-.69 0-1.25.56-1.25 1.25v3.5a1.25 1.25 0 1 0 2.5 0v-3.5C11 5.56 10.44 5 9.75 5"/>
                    </svg> */}
                </button>
            </div>
        </div>
    )
}