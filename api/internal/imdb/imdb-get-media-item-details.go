package imdb

import (
	"flickpick-api/internal/models"
	"flickpick-api/internal/utils"
)

func (imdbService *ImdbService) GetImdbMediaItemDetails(imdbId string) (error, *models.MediaItem) {

	query := `query GetTitle($id: ID!) {
				title(id: $id) {
					id
					titleText { text }
					titleType { text id }
					releaseYear { year }
					runtime { seconds }
					ratingsSummary { aggregateRating voteCount }

					genres { genres { text id } }

					plot {
					plotText { plainText }
					language { id }
					}

					primaryImage {
					url width height
					caption { plainText }
					}

					certificate {
					rating
					country { text }
					}

					countriesOfOrigin { countries { text id } }

					productionStatus { currentProductionStage { text id } }
					canHaveEpisodes

					series {
					series {
						id
						titleText { text }
						releaseYear { year }
					}
					}

					episodes {
					episodes(first: 1) {
						total
					}
					}

					titleGenres {
					genres {
						genre { text }
					}
					}

					meterRanking {
					currentRank
					rankChange { changeDirection difference }
					}

					latestTrailer {
					id
					name { value }
					thumbnail { url }
					runtime { value }
					playbackURLs {
						displayName { value }
						url
					}
					contentType { displayName { value } }
					createdDate
					}

					    cast: credits(first: 15, filter: { categories: ["actor", "actress"] }) {
							edges {
								node {
								name {
									nameText {
									text
									}
									id
									primaryImage {
							url 
							caption { plainText }
							}
								}
									
								}
							}
						}

					moreLikeThisTitles(first: 5) {
					edges {
						node {
						id
						titleText { text }
						releaseYear { year }
						ratingsSummary { aggregateRating }
						primaryImage { url }
						titleType { text id }
						}
					}
					}

					isAdult
				}
	}`

	var response GetTitleResponse

	payload := Payload{
		Query:         query,
		OperationName: "GetTitle",
		Variables: struct {
			ID string `json:"id"`
		}{ID: imdbId},
	}

	err := imdbService.Client.Post(
		imdbService.GraphqlUrl,
		nil,
		payload,
		&response,
	)

	if err != nil {
		return err, nil
	}

	if response.Data.Title == nil {
		return utils.NoItemsFound, nil
	}

	item := response.Data.Title

	var titleType string

	if item.TitleType.ID == "tvSeries" {
		titleType = models.MediaTypeTv
	}

	if item.TitleType.ID == "movie" {
		titleType = models.MediaTypeMovie
	}

	var mediaItem = models.MediaItem{
		ID:        item.ID,
		Title:     item.TitleText.Text,
		MediaType: titleType,
		Artwork: models.Artwork{
			Poster:   item.PrimaryImage.URL,
			Backdrop: "",
		},
		Genres:          make([]string, 0, len(item.Genres.Genres)),
		VoteCount:       utils.FormatNumber(item.RatingsSummary.VoteCount),
		Rating:          &item.RatingsSummary.AggregateRating,
		Rank:            &item.MeterRanking.CurrentRank,
		Plot:            &item.Plot.PlotText.PlainText,
		ChangeDirection: &item.MeterRanking.RankChange.ChangeDirection,
		Difference:      &item.MeterRanking.RankChange.Difference,
		Certificate:     &item.Certificate.Rating,
		ReleaseYear:     &item.ReleaseYear.Year,
		RunTime:         utils.FormatSeconds(item.Runtime.Seconds),
		Cast:            make([]models.MediaItemPerson, 0, len(item.Cast.Edges)),
		MoreLikeThis:    make([]models.MoreLikeThis, 0, len(item.MoreLikeThisTitles.Edges)),
	}

	//Generes
	for i := range item.Genres.Genres {
		mediaItem.Genres = append(mediaItem.Genres, item.Genres.Genres[i].Text)
	}

	//Cast
	for i := range item.Cast.Edges {
		person := item.Cast.Edges[i].Node

		mediaItem.Cast = append(mediaItem.Cast, models.MediaItemPerson{
			Name:     person.Name.NameText.Text,
			Id:       person.Name.ID,
			PhotoUrl: utils.GetImageUrl(person.Name.PrimaryImage.URL, 300),
		})
	}

	//More like this
	for i := range item.MoreLikeThisTitles.Edges {
		moreLikeThisItem := item.MoreLikeThisTitles.Edges[i].Node

		var moreLikeThisItemTitleType string

		if moreLikeThisItem.TitleType.ID == "tvSeries" {
			moreLikeThisItemTitleType = models.MediaTypeTv
		}

		if moreLikeThisItem.TitleType.ID == "movie" {
			moreLikeThisItemTitleType = models.MediaTypeMovie
		}

		mediaItem.MoreLikeThis = append(mediaItem.MoreLikeThis, models.MoreLikeThis{
			ID:        moreLikeThisItem.ID,
			Poster:    utils.GetImageUrl(moreLikeThisItem.PrimaryImage.URL, 300),
			Title:     moreLikeThisItem.TitleText.Text,
			MediaType: moreLikeThisItemTitleType,
		})
	}

	return nil, &mediaItem
}

type Payload struct {
	Query         string `json:"query"`
	OperationName string `json:"operationName"`
	Variables     struct {
		ID string `json:"id"`
	} `json:"variables"`
}

type GetTitleResponse struct {
	Data Data `json:"data"`
}

type Data struct {
	Title *Title `json:"title"`
}

type Title struct {
	ID                 string         `json:"id"`
	TitleText          TitleText      `json:"titleText"`
	TitleType          TitleType      `json:"titleType"`
	PrimaryImage       PrimaryImage   `json:"primaryImage"`
	Genres             Genres         `json:"genres"`
	RatingsSummary     RatingsSummary `json:"ratingsSummary"`
	MeterRanking       MeterRanking   `json:"meterRanking"`
	Plot               Plot           `json:"plot"`
	Certificate        Certificate    `json:"certificate"`
	ReleaseYear        ReleaseYear    `json:"releaseYear"`
	Runtime            Runtime        `json:"runtime"`
	Cast               Cast           `json:"cast"`
	MoreLikeThisTitles struct {
		Edges []struct {
			Node MoreLikeThisNode `json:"node"`
		} `json:"edges"`
	} `json:"moreLikeThisTitles"`
}

type MoreLikeThisNode struct {
	ID             string         `json:"id"`
	TitleText      TitleText      `json:"titleText"`
	ReleaseYear    ReleaseYear    `json:"releaseYear"`
	RatingsSummary RatingsSummary `json:"ratingsSummary"`
	PrimaryImage   PrimaryImage   `json:"primaryImage"`
	TitleType      TitleType      `json:"titleType"`
}
type TitleType struct {
	Text string `json:"text"`
	ID   string `json:"id"`
}

type TitleText struct {
	Text string `json:"text"`
}

type PrimaryImage struct {
	URL string `json:"url"`
}

type Genres struct {
	Genres []GenreItem `json:"genres"`
}

type GenreItem struct {
	Text string `json:"text"`
}

type RatingsSummary struct {
	AggregateRating float64 `json:"aggregateRating"`
	VoteCount       int     `json:"voteCount"`
}

type MeterRanking struct {
	CurrentRank int        `json:"currentRank"`
	RankChange  RankChange `json:"rankChange"`
}

type RankChange struct {
	ChangeDirection string `json:"changeDirection"`
	Difference      int    `json:"difference"`
}

type Plot struct {
	PlotText PlotText `json:"plotText"`
}

type PlotText struct {
	PlainText string `json:"plainText"`
}

type Certificate struct {
	Rating string `json:"rating"`
}

type ReleaseYear struct {
	Year int `json:"year"`
}

type Runtime struct {
	Seconds int `json:"seconds"`
}

type Cast struct {
	Edges []CastEdge `json:"edges"`
}

type CastEdge struct {
	Node CastNode `json:"node"`
}

type CastNode struct {
	Name Person `json:"name"`
}

type Person struct {
	ID           string       `json:"id"`
	NameText     NameText     `json:"nameText"`
	PrimaryImage PrimaryImage `json:"primaryImage"`
}

type NameText struct {
	Text string `json:"text"`
}

type Caption struct {
	PlainText string `json:"plainText"`
}
