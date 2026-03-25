// 柱状图组件
//1. 把功能代码都放到这个组件中
//2. 组件的参数要通过props传递过来
import { useRef, useEffect } from 'react'
import * as echarts from 'echarts'

interface BarChartProps {
    xData: string[]
    sData: number[]
    style?: React.CSSProperties
}

const BarChart = ({ xData, sData, style = { width: '400px', height: '300px' } }: BarChartProps) => {
    const chartRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        // 1. 获取 DOM 实例
        const chartDom = chartRef.current
        if (!chartDom) return

        // 2. 初始化实例（先尝试获取已存在的实例，如果没有再初始化）
        let chart = echarts.getInstanceByDom(chartDom)
        if (!chart) {
            chart = echarts.init(chartDom)
        }
        // 2. 准备图表参数
        const option = {
            xAxis: {
                type: 'category',
                data: xData
            },
            yAxis: {
                type: 'value'
            },
            series: [
                {
                    data: sData,
                    type: 'bar'
                }
            ]
        }
        // 3. 渲染参数
        chart.setOption(option)
    }, [sData, xData])
    return <div ref={chartRef} style={style}></div>
}

export { BarChart }