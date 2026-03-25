import { BarChart } from './components/BarChart'
const Home = () => {
    return (
        <div>
            <BarChart
                xData={['Vue', 'React', 'Angular']}
                sData={[2000, 5000, 1000]}
                style={{ width: '400px', height: '300px' }} />

            <BarChart
                xData={['Vue', 'React', 'Angular']}
                sData={[200, 500, 100]}
                style={{ width: '400px', height: '300px' }} />
        </div>
    )
}
export default Home
