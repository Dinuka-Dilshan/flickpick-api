package main

import (
	"context"
	apiClient "flickpick-api/internal/api-client"
	"flickpick-api/internal/models"
	realdebrid "flickpick-api/internal/real-debrid"
	"os"

	"github.com/aws/aws-lambda-go/events"
	"github.com/aws/aws-lambda-go/lambda"
)

var realDebridService realdebrid.RealDebridService

func init() {
	realdebridClientId := os.Getenv("REAL_DEBRID_CLIENT_ID")
	realDebridService = *realdebrid.CreateRealDebridService(
		realdebridClientId,
		apiClient.CreateApiClient("", false),
		"https://api.real-debrid.com/oauth/v2/",
	)
}

var handleRequest models.AwsLAmbdaFunction = func(ctx context.Context,
	request events.APIGatewayV2HTTPRequest) (events.APIGatewayV2HTTPResponse, error) {

	deviceCode, deviceCodeOk := request.QueryStringParameters["deviceCode"]

	if !deviceCodeOk {
		response, err := realDebridService.GetAuthenticationData()
		if err != nil {
			return models.CreateApiErrorResponse("failed to get authentication data", 500), nil
		}

		return models.CreateApiSuccessResponse(response, 200), nil
	}

	authTokens, err := realDebridService.GetAuthTokens(deviceCode)
	if err != nil {
		return models.CreateApiErrorResponse("failed to get auth tokens", 500), nil
	}

	return models.CreateApiSuccessResponse(authTokens, 200), nil

}

func main() {
	lambda.Start(handleRequest)
}
