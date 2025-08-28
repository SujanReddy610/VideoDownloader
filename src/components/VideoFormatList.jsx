import React from 'react';
import './VideoFormatList.css';

const VideoFormatList = ({ formats }) => {
    return (
        <div className='format-list'>
            <h3>Available Formats</h3>
            <ul>
                {formats.map((format, index) => (
                    <li key={index}>
                        <a href={format.url} target='_blank' rel='noopener noreferrer'>
                            {format.quality} - {format.container}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default VideoFormatList;
