package imdb

import (
	"flickpick-api/internal/models"
	"flickpick-api/internal/utils"
	"fmt"
	"log/slog"
)

func (imdbService *ImdbService) SearchMediaItem(query string) ([]models.SearchMediaItemResult, error) {

	//https://v3.sg.media-imdb.com/suggestion/h/harry.json
	url := fmt.Sprintf("%v%c/%v.json", imdbService.SearchUrl, query[0], query)

	var response ImdbSearchResponse

	err := imdbService.Client.Get(url, &response)
	if err != nil {
		slog.Error(err.Error())
		return nil, err
	}

	searchResponse := make([]models.SearchMediaItemResult, 0, 5)

	for i := range response.D {
		item := response.D[i]
		mediaType := item.QID

		if mediaType != "tvSeries" && mediaType != "movie" {
			continue
		}

		if mediaType == "tvSeries" {
			mediaType = models.MediaTypeTv
		}

		searchResponse = append(searchResponse, models.SearchMediaItemResult{
			ID:        item.ID,
			Title:     item.L,
			MediaType: mediaType,
			Artwork: models.Artwork{
				Poster: utils.GetImageUrl(item.I.ImageURL, 300),
			},
		})
	}

	return searchResponse, nil

}

type ImdbSearchResponse struct {
	D []ImdbItem `json:"d"`
	Q string     `json:"q"`
	V int        `json:"v"`
}

type ImdbItem struct {
	I    *Image      `json:"i,omitempty"`
	ID   string      `json:"id"`
	L    string      `json:"l"`              // title
	Q    string      `json:"q"`              // type description
	QID  string      `json:"qid"`            // type id (movie, tvSeries etc)
	Rank int         `json:"rank,omitempty"` // not always present
	S    string      `json:"s"`              // stars / cast
	V    []VideoItem `json:"v,omitempty"`    // videos
	VT   int         `json:"vt,omitempty"`   // video count
	Y    int         `json:"y,omitempty"`    // year
}

type Image struct {
	Height   int    `json:"height"`
	ImageURL string `json:"imageUrl"`
	Width    int    `json:"width"`
}

type VideoItem struct {
	I  *Image `json:"i,omitempty"`
	ID string `json:"id"`
	L  string `json:"l"`           // label
	S  string `json:"s,omitempty"` // duration
}
