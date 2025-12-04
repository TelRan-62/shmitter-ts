import './App.css'
import Navigation from "./components/Navigation.tsx";
import Body from "./components/Body.tsx";
import {useState} from "react";
import {TwitterContext} from "./utils/context.ts";
import type {Stats, StatsType, User} from "./utils/types";

function App() {
    const [user, setUser] = useState<User>({
        name: 'Monster',
        avatar: 'https://gravatar.com/avatar/000?d=monsterid'
    });

    const [stats, setStats] = useState<Stats>({
        followers: 0,
        following: 0
    });

    const changeAvatar = (url: string | null) => {
        setUser({...user, avatar: url || user.avatar});
    }

    const changeName = (name: string | null) => {
        setUser({...user, name: name || user.name});
    }

    const changeStats = (statsType: StatsType, sum: number) => {
        const res = stats[statsType] + sum;
        setStats({...stats, [statsType]: res < 0 ? 0 : res});
    }

    return (
        <div className={'app'}>
            <TwitterContext.Provider value={{
                user, stats, changeAvatar, changeName, changeStats,
            }}>
                <Navigation/>
                <Body/>
            </TwitterContext.Provider>
        </div>
    )
}

export default App
