package models

import (
	"context"
	"encoding/json"

	"github.com/aws/aws-lambda-go/events"
)

type ApiErrorMessage struct {
	Error string `json:"error"`
}

type AwsLAmbdaFunction func(ctx context.Context, request events.APIGatewayV2HTTPRequest) (events.APIGatewayV2HTTPResponse, error)

var headers map[string]string = map[string]string{"Content-Type": "application/json"}

func CreateApiErrorResponse(message string, statusCode int) events.APIGatewayV2HTTPResponse {
	jsonMessage, err := json.Marshal(ApiErrorMessage{
		Error: message,
	})

	if err != nil {
		return events.APIGatewayV2HTTPResponse{
			StatusCode: 500,
			Headers:    headers,
		}
	}

	return events.APIGatewayV2HTTPResponse{
		StatusCode: statusCode,
		Body:       string(jsonMessage),
		Headers:    headers,
	}
}

type ApiSuccessMessage struct {
	Data any `json:"data"`
}

func CreateApiSuccessResponse(data any, statusCode int) events.APIGatewayV2HTTPResponse {
	jsonData, err := json.Marshal(ApiSuccessMessage{
		Data: data,
	})

	if err != nil {
		return events.APIGatewayV2HTTPResponse{
			StatusCode: 500,
			Headers:    headers,
		}
	}

	return events.APIGatewayV2HTTPResponse{
		StatusCode: statusCode,
		Body:       string(jsonData),
		Headers:    headers,
	}
}
