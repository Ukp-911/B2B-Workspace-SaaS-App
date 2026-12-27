import "./Loading.css"
const Loading = () => {
    return (
        <div className="loading-page" role="status">
            <div className="loading-spinner" aria-hidden="true" />
            <p className="loading-text">Loading your tasks…</p>
        </div>
    )
}

export default Loading
