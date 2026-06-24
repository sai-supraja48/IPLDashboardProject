// Write your code here

import {Component} from 'react'
import {Link} from 'react-router-dom'
import {PieChart, Pie, Cell, Legend, Tooltip} from 'recharts'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import MatchStatistics from '../MatchStatistics'
import './index.css'

/* eslint-disable prettier/prettier */

class TeamMatches extends Component {
  state = {
    teamBannerUrl: '',
    latestMatchDetails: {},
    recentMatches: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedLatestMatch = {
      umpires: data.latest_match_details.umpires,
      result: data.latest_match_details.result,
      manOfTheMatch: data.latest_match_details.man_of_the_match,
      id: data.latest_match_details.id,
      date: data.latest_match_details.date,
      venue: data.latest_match_details.venue,
      competingTeam: data.latest_match_details.competing_team,
      competingTeamLogo: data.latest_match_details.competing_team_logo,
      firstInnings: data.latest_match_details.first_innings,
      secondInnings: data.latest_match_details.second_innings,
      matchStatus: data.latest_match_details.match_status,
    }

    const updatedRecentMatches = data.recent_matches.map(each => ({
      umpires: each.umpires,
      result: each.result,
      manOfTheMatch: each.man_of_the_match,
      id: each.id,
      date: each.date,
      venue: each.venue,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      firstInnings: each.first_innings,
      secondInnings: each.second_innings,
      matchStatus: each.match_status,
    }))

    this.setState({
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: updatedLatestMatch,
      recentMatches: updatedRecentMatches,
      isLoading: false,
    })
  }

  renderLoader = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  renderTeamMatches = () => {
    const {teamBannerUrl, latestMatchDetails, recentMatches} = this.state

    const wonMatches = recentMatches.filter(each => each.matchStatus === 'Won')
      .length

    const lostMatches = recentMatches.filter(
      each => each.matchStatus === 'Lost',
    ).length

    const drawMatches = recentMatches.filter(
      each => each.matchStatus === 'Draw',
    ).length

    const pieChartData = [
      {
        name: 'Won',
        value: wonMatches,
      },
      {
        name: 'Lost',
        value: lostMatches,
      },
      {
        name: 'Draw',
        value: drawMatches,
      },
    ]

    const COLORS = ['#28a745', '#dc3545', '#ffc107']

    return (
      <div className="team-matches-container">
        <Link to="/">
          <button type="button" className="back-button">
            Back
          </button>
        </Link>

        <img src={teamBannerUrl} alt="team banner" className="team-banner" />

        <h1 className="latest-match-heading">Latest Matches</h1>

        <LatestMatch matchDetails={latestMatchDetails} />

        <div className="pie-chart-container">
          <h1 className="latest-match-heading">Match Statistics</h1>
          <MatchStatistics data={pieChartData} />
        </div>

        <ul className="recent-matches-list">
          {recentMatches.map(eachMatch => (
            <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state
    return isLoading ? this.renderLoader() : this.renderTeamMatches()
  }
}

export default TeamMatches
