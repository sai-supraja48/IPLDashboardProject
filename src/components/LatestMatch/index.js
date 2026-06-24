// Write your code here

import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props

  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = matchDetails

  return (
    <div className="latest-match-container">
      <div className="latest-match-top">
        <div>
          <p className="team-name">{competingTeam}</p>
          <p className="match-date">{date}</p>
          <p className="match-venue">{venue}</p>
          <p className="match-result">{result}</p>
        </div>

        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="latest-match-logo"
        />
      </div>

      <hr className="separator" />

      <div className="latest-match-bottom">
        <p>First Innings</p>
        <p>{firstInnings}</p>

        <p>Second Innings</p>
        <p>{secondInnings}</p>

        <p>Man Of The Match</p>
        <p>{manOfTheMatch}</p>

        <p>Umpires</p>
        <p>{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
