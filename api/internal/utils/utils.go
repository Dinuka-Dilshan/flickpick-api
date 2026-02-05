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
