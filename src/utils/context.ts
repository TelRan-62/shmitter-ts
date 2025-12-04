import {createContext} from "react";
import type {StatsType, TwitterContextValue} from "./types";


export const TwitterContext = createContext<TwitterContextValue>({
    user: {
        name: 'Monster',
        avatar: 'https://gravatar.com/avatar/000?d=monsterid'
    },
    stats: {
        followers: 0,
        following: 0
    },
    changeAvatar: (url: string | null) => console.log(url),
    changeName:  (name: string | null) => console.log(name),
    changeStats: (statsType: StatsType, sum: number) => console.log(statsType, sum),
});