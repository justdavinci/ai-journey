"use client";

import { useState } from "react";

type Props = {
    user: {
        name: string;
        repos: number;
    };
};

export function GitHubCard({ user }: Props) {
    const [visible, setVisible] = useState(true);

    const handleClick = () => {
        setVisible((v) => !v); // functional updater to avoid react batching
    };
    
    // const showInfo = () => {
    //     if (visible) {
    //         return (
    //             <>
    //                 <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
    //                 <p>Public repos: {user.repos}</p>
    //             </>
    //         );

    //     } else {
    //         return null;
    //     };
    // };

    return (
        <>
            {visible && (
                <>
                    <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
                    <p>Public repos: {user.repos}</p>
                </>
            )}

            <button onClick={handleClick}>
                BUTTON
            </button>
        </>
    );
};
