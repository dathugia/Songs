import Song from "./song.js"
import songs from "../data/songs.json"
import "./songList.css"

function SongList() {
    return (
        <div className="song-list-container">
            <div className="container">
                <h2 className="song-list-title">Danh sách bài hát</h2>
                <div className="song-grid">
                    {songs.map((song) => (
                        <Song
                            key={song.id}
                            name={song.name}
                            image={song.image}
                            rating={song.rating}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default SongList;