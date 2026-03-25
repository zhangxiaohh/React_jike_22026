import { useEffect, useState } from 'react'
import { getChannelAPI } from '@/apis/article'

//定义接口
interface Channel {
    id: number
    name: string
}

//封装获取频道列表的函数
function useChannel() {
    // 1. 定义状态变量，用来存储频道列表
    const [channels, setChannels] = useState<Channel[]>([])
    // 2. 调用接口函数，获取频道列表
    useEffect(() => {
        async function getChannelList() {
            const res = await getChannelAPI()
            setChannels(res.data.channels)
        }
        getChannelList()
    }, [])
    return channels
}

export default useChannel
