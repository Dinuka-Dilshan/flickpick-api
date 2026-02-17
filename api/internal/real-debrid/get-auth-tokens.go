package realdebrid

import "net/url"

type AuthTokensResponse struct {
	AccessToken  string `json:"accessToken"`
	TokenType    string `json:"tokenType"`
	ExpiresIn    int    `json:"expiresIn"`
	RefreshToken string `json:"refreshToken"`
	ClientID     string `json:"clientID"`
	ClientSecret string `json:"clientSecret"`
}

func (realDebridService *RealDebridService) GetAuthTokens(deviceCode string) (*AuthTokensResponse, error) {

	params := url.Values{}
	params.Set("client_id", realDebridService.clientId)
	params.Set("code", deviceCode)

	var response struct {
		ClientID     string `json:"client_id"`
		ClientSecret string `json:"client_secret"`
	}

	err := realDebridService.httpClient.Get(
		realDebridService.authUrl+"device/credentials",
		params,
		&response,
	)

	if err != nil {
		return nil, err
	}

	var tokenResponse struct {
		AccessToken  string `json:"access_token"`
		TokenType    string `json:"token_type"`
		ExpiresIn    int    `json:"expires_in"`
		RefreshToken string `json:"refresh_token"`
	}

	if err := realDebridService.httpClient.FormData(
		realDebridService.authUrl+"token",
		nil,
		url.Values{
			"client_id":     {response.ClientID},
			"client_secret": {response.ClientSecret},
			"code":          {deviceCode},
			"grant_type":    {"http://oauth.net/grant_type/device/1.0"},
		},
		&tokenResponse,
	); err != nil {
		return nil, err
	}

	return &AuthTokensResponse{
		AccessToken:  tokenResponse.AccessToken,
		TokenType:    tokenResponse.TokenType,
		ExpiresIn:    tokenResponse.ExpiresIn,
		RefreshToken: tokenResponse.RefreshToken,
		ClientID:     response.ClientID,
		ClientSecret: response.ClientSecret,
	}, nil
}
