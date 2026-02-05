package models

const MediaTypeMovie = "movie"
const MediaTypeTv = "tv"

type Artwork struct {
	Poster   string `json:"poster"`
	Backdrop string `json:"backdrop"`
}

type MediaItemPerson struct {
	Name     string `json:"name"`
	Id       string `json:"id"`
	PhotoUrl string `json:"photoUrl"`
}

type MoreLikeThis struct {
	ID        string `json:"id"`
	Title     string `json:"title"`
	MediaType string `json:"mediaType"`
	Poster    string `json:"poster"`
}

type SearchMediaItemResult struct {
	ID        string  `json:"id"`
	Title     string  `json:"title"`
	MediaType string  `json:"mediaType"`
	Artwork   Artwork `json:"artwork"`
}

type MediaItem struct {
	ID        string   `json:"id"`
	Title     string   `json:"title"`
	MediaType string   `json:"mediaType"`
	Artwork   Artwork  `json:"artwork"`
	Genres    []string `json:"genres"`
	VoteCount string   `json:"voteCount"`

	Rating          *float64          `json:"rating,omitempty"`
	Rank            *int              `json:"rank,omitempty"`
	Plot            *string           `json:"plot,omitempty"`
	ChangeDirection *string           `json:"changeDirection,omitempty"`
	Difference      *int              `json:"difference,omitempty"`
	Certificate     *string           `json:"certificate,omitempty"`
	ReleaseYear     *int              `json:"releaseYear,omitempty"`
	RunTime         *int              `json:"runTime,omitempty"`
	Cast            []MediaItemPerson `json:"cast"`
	MoreLikeThis    []MoreLikeThis    `json:"moreLikeThis"`
}
