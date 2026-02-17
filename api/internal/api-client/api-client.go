package apiClient

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"
)

type Client struct {
	client       *http.Client
	BearerToken  string
	MimicHeaders bool
}

func CreateApiClient(bearerToken string, mimicHeaders bool) *Client {
	client := http.Client{
		Timeout: time.Second * 30,
	}

	return &Client{
		client:       &client,
		BearerToken:  bearerToken,
		MimicHeaders: mimicHeaders,
	}
}

func (apiClient *Client) Get(url string, queryString url.Values, jsonRes any) error {

	if queryString != nil {
		url = fmt.Sprintf("%s?%s", url, queryString.Encode())
	}

	request, err := http.NewRequest("GET", url, nil)
	if err != nil {
		return err
	}

	request.Header.Add("accept", "application/json")
	if len(apiClient.BearerToken) > 0 {
		request.Header.Add("Authorization", fmt.Sprintf("Bearer %v", apiClient.BearerToken))
	}

	response, err := apiClient.client.Do(request)

	if err != nil {
		return err
	}
	defer response.Body.Close()

	if response.StatusCode < 200 || response.StatusCode > 299 {
		errorResponse, err := io.ReadAll(response.Body)

		if err != nil {
			return err
		}

		return errors.New(string(errorResponse))
	}

	if err := json.NewDecoder(response.Body).Decode(&jsonRes); err != nil {
		return err
	}

	return nil
}

func (apiClient *Client) Post(baseUrl string, queryString url.Values, body any, jsonRes any) error {

	marshal, err := json.Marshal(body)
	if err != nil {
		return err
	}

	if queryString != nil {
		baseUrl = fmt.Sprintf("%s?%s", baseUrl, queryString.Encode())
	}

	request, err := http.NewRequest("POST", baseUrl, bytes.NewReader(marshal))
	if err != nil {
		return err
	}

	if apiClient.MimicHeaders {
		request.Header.Add("Accept", "application/graphql+json, application/json")
		request.Header.Add("Accept-Language", "en-US,en;q=0.9")
		request.Header.Add("Content-Type", "application/json")
		request.Header.Add("Origin", "https://www.imdb.com")
		request.Header.Add("Priority", "u=1, i")
		request.Header.Add("User-Agent", "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Mobile Safari/537.36")
	}

	response, err := apiClient.client.Do(request)

	if err != nil {
		return err
	}
	defer response.Body.Close()

	if response.StatusCode < 200 || response.StatusCode > 299 {
		errorResponse, err := io.ReadAll(response.Body)

		if err != nil {
			return err
		}

		return errors.New(string(errorResponse))
	}

	if err := json.NewDecoder(response.Body).Decode(&jsonRes); err != nil {
		return err
	}

	return nil
}

func (apiClient *Client) FormData(url string, queryString url.Values, formData url.Values, jsonRes any) error {
	if queryString != nil {
		url = fmt.Sprintf("%s?%s", url, queryString.Encode())
	}

	request, err := http.NewRequest("POST", url, strings.NewReader(formData.Encode()))
	if err != nil {
		return err
	}

	request.Header.Add("Content-Type", "application/x-www-form-urlencoded")

	response, err := apiClient.client.Do(request)
	if err != nil {
		return err
	}
	defer response.Body.Close()

	if response.StatusCode < 200 || response.StatusCode > 299 {
		errorResponse, err := io.ReadAll(response.Body)

		if err != nil {
			return err
		}

		return errors.New(string(errorResponse))
	}

	if err := json.NewDecoder(response.Body).Decode(&jsonRes); err != nil {
		return err
	}

	return nil
}
