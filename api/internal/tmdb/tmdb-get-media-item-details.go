package tmdb

import (
	"errors"
	apiClient "flickpick-api/internal/api-client"
	"flickpick-api/internal/models"
	"fmt"
)

type Tmdb struct {
	Client  apiClient.Client
	TmdbUrl string
}

func (tmdb *Tmdb) GetTmdbMediaItemDetails(imdbId, mediaItemType string) (error, *models.MediaItem) {

	if mediaItemType != "movie" && mediaItemType != "tv" {
		return errors.New("invalid media item type"), nil
	}

	var response FindResponse

	err := tmdb.Client.Get(fmt.Sprintf("%vfind/%v?external_source=imdb_id&language=en-US", tmdb.TmdbUrl, imdbId), &response)

	if err != nil {
		return err, nil
	}

	if mediaItemType == "movie" {

		if len(response.MovieResults) == 0 {
			return errors.New("Cannot find movie"), nil
		}

		item := response.MovieResults[0]

		mediaItem := models.MediaItem{
			ID:        imdbId,
			Title:     item.Title,
			MediaType: item.MediaType,
			Artwork: models.Artwork{
				Poster:   fmt.Sprintf("https://image.tmdb.org/t/p/original%v", item.PosterPath),
				Backdrop: fmt.Sprintf("https://image.tmdb.org/t/p/original%v", item.BackdropPath),
			},
			Plot: &item.Overview,
		}

		return nil, &mediaItem

	}

	if mediaItemType == "tv" {

		if len(response.TVResults) == 0 {
			return errors.New("Cannot find tv"), nil
		}

		item := response.TVResults[0]

		mediaItem := models.MediaItem{
			ID:        imdbId,
			Title:     item.Name,
			MediaType: item.MediaType,
			Artwork: models.Artwork{
				Poster:   fmt.Sprintf("https://image.tmdb.org/t/p/original%v", item.PosterPath),
				Backdrop: fmt.Sprintf("https://image.tmdb.org/t/p/original%v", item.BackdropPath),
			},
			Plot: &item.Overview,
		}

		return nil, &mediaItem

	}

	return nil, nil

}

type FindResponse struct {
	MovieResults     []MovieResult     `json:"movie_results"`
	PersonResults    []PersonResult    `json:"person_results"`
	TVResults        []TVResult        `json:"tv_results"`
	TVEpisodeResults []TVEpisodeResult `json:"tv_episode_results"`
	TVSeasonResults  []TVSeasonResult  `json:"tv_season_results"`
}

type MovieResult struct {
	Adult            bool    `json:"adult"`
	BackdropPath     string  `json:"backdrop_path"`
	ID               int     `json:"id"`
	Title            string  `json:"title"`
	OriginalTitle    string  `json:"original_title"`
	Overview         string  `json:"overview"`
	PosterPath       string  `json:"poster_path"`
	MediaType        string  `json:"media_type"`
	OriginalLanguage string  `json:"original_language"`
	GenreIDs         []int   `json:"genre_ids"`
	Popularity       float64 `json:"popularity"`
	ReleaseDate      string  `json:"release_date"`
	Video            bool    `json:"video"`
	VoteAverage      float64 `json:"vote_average"`
	VoteCount        int     `json:"vote_count"`
}

type PersonResult struct {
	ID int `json:"id"`
}

type TVResult struct {
	Adult            bool     `json:"adult"`
	BackdropPath     string   `json:"backdrop_path"`
	ID               int      `json:"id"`
	Name             string   `json:"name"`
	OriginalName     string   `json:"original_name"`
	Overview         string   `json:"overview"`
	PosterPath       string   `json:"poster_path"`
	MediaType        string   `json:"media_type"`
	OriginalLanguage string   `json:"original_language"`
	GenreIDs         []int    `json:"genre_ids"`
	Popularity       float64  `json:"popularity"`
	FirstAirDate     string   `json:"first_air_date"`
	VoteAverage      float64  `json:"vote_average"`
	VoteCount        int      `json:"vote_count"`
	OriginCountry    []string `json:"origin_country"`
}

type TVEpisodeResult struct {
	ID int `json:"id"`
}

type TVSeasonResult struct {
	ID int `json:"id"`
}
