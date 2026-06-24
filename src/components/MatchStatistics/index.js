import {PieChart, Pie, Cell, Legend} from 'recharts'
import './index.css'

const COLORS = ['#4caf50', '#f44336', '#ff9800']

const MatchStatistics = props => {
  const {data} = props

  return (
    <div className="match-statistics-container">
      <PieChart width={400} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Legend />
      </PieChart>
    </div>
  )
}

export default MatchStatistics
