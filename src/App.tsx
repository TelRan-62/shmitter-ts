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
        setUser(prevState => ({...prevState, avatar: url || prevState.avatar}))
    }

    const changeName = (name: string | null) => {
        setUser(prevState => ({...prevState, name: name || prevState.name}));
    }

    const changeStats = (statsType: StatsType, sum: number) => {
        const res = stats[statsType] + sum;
        setStats(prevState => ({...prevState, [statsType]: res < 0 ? 0 : res}));
        if(Math.random() > 0.5) {
            setStats(prevState => ({...prevState, [statsType]: prevState[statsType] + 1}));
            console.log('Win');
        }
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
