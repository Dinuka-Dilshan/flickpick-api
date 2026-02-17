package realdebrid

import (
	"log"
	"net/url"
)

type AuthenticationDataResponse struct {
	DeviceCode      string `json:"deviceCode"`
	UserCode        string `json:"userCode"`
	Interval        int    `json:"interval"`
	ExpiresIn       int    `json:"expiresIn"`
	VerificationURL string `json:"verificationURL"`
}

func (realDebridService *RealDebridService) GetAuthenticationData() (*AuthenticationDataResponse, error) {

	var response struct {
		DeviceCode      string `json:"device_code"`
		UserCode        string `json:"user_code"`
		Interval        int    `json:"interval"`
		ExpiresIn       int    `json:"expires_in"`
		VerificationURL string `json:"verification_url"`
	}

	params := url.Values{}
	params.Set("client_id", realDebridService.clientId)
	params.Set("new_credentials", "yes")

	if err := realDebridService.httpClient.Get(
		realDebridService.authUrl+"device/code",
		params,
		&response,
	); err != nil {
		log.Printf("failed to get authentication data: %v", err)
		return nil, err
	}

	return &AuthenticationDataResponse{
		DeviceCode:      response.DeviceCode,
		UserCode:        response.UserCode,
		Interval:        response.Interval,
		ExpiresIn:       response.ExpiresIn,
		VerificationURL: response.VerificationURL,
	}, nil

}
