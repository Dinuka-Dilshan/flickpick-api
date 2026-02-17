package utils

import (
	"fmt"
	"strings"
)

func FormatNumber(num int) string {
	if num < 1000 {
		return fmt.Sprintf("%v", num)
	}

	if num < 10_000 {
		floatValue := float32(num) / 1000.0
		valString := fmt.Sprintf("%.1f", floatValue)

		if strings.HasSuffix(valString, ".0") {
			return fmt.Sprintf("%.0fK", floatValue)
		}

		return fmt.Sprintf("%vK", valString)
	}

	if num < 1_000_000 {
		floatValue := float32(num) / 1000.0
		valString := fmt.Sprintf("%.0f", floatValue)

		return fmt.Sprintf("%vK", valString)
	}

	floatValue := float32(num) / 1_000_000.0
	valString := fmt.Sprintf("%.1f", floatValue)

	if strings.HasSuffix(valString, ".0") {
		return fmt.Sprintf("%.0fM", floatValue)
	}

	return fmt.Sprintf("%vM", valString)

}

func GetImageUrl(url string, size int) string {

	if url == "" {
		return ""
	}

	imageUrlSplits := strings.Split(url, "@._V1_")

	if len(imageUrlSplits) == 1 {
		return url
	}

	return fmt.Sprintf("%v@._V1_FMjpg_UX%v_.jpg", imageUrlSplits[0], size)
}

func FormatSeconds(seconds int) string {
	hours := seconds / 3600
	minutes := (seconds % 3600) / 60

	if hours == 0 && minutes == 0 {
		return "0s"
	}

	time := ""

	if hours != 0 {
		time = fmt.Sprintf("%dh", hours)
	}

	if minutes != 0 {
		if time != "" {
			time += " "
		}
		time += fmt.Sprintf("%dm", minutes)
	}

	return time
}
