import './index.css'

const SuggestionItem = props => {
  const {item, onClickSuggestion} = props
  const {suggestion} = item

  const copyToInput = () => {
    onClickSuggestion(suggestion)
  }

  return (
    <li className="listContainer">
      <p>{suggestion}</p>
      <img
        onClick={copyToInput}
        src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
        alt="arrow"
      />
    </li>
  )
}

export default SuggestionItem
