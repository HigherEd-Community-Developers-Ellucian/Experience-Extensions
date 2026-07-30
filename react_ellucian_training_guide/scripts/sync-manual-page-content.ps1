$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$book = Join-Path $root 'book'
$output = Join-Path $root 'src/data/manualContent.generated.js'

function ConvertTo-Slug {
    param([string]$Value)

    $slug = $Value.ToLowerInvariant() -replace '[^a-z0-9]+', '-'
    return $slug.Trim('-')
}

function Get-ShortTitle {
    param(
        [string]$Title,
        [System.IO.FileInfo]$File,
        [string]$Category
    )

    $clean = ($Title -replace '^\d+\.\s*', '').Trim()

    if ($Category -eq 'Chapters' -and $File.BaseName -match '^(\d+)-') {
        $chapterNumber = $Matches[1]
        if ($chapterNumber -eq '00') {
            return '00. Title Page'
        }

        return "$chapterNumber. $clean"
    }

    return $clean
}

function Get-Summary {
    param([object[]]$Blocks)

    $paragraph = $Blocks | Where-Object { $_.type -eq 'paragraph' -and $_.text } | Select-Object -First 1
    if (-not $paragraph) {
        return 'Training manual content.'
    }

    $summary = $paragraph.text
    if ($summary.Length -gt 180) {
        return $summary.Substring(0, 177).TrimEnd() + '...'
    }

    return $summary
}

function Add-ParagraphBlock {
    param(
        [System.Collections.Generic.List[object]]$Blocks,
        [System.Collections.Generic.List[string]]$ParagraphLines
    )

    if ($ParagraphLines.Count -eq 0) {
        return
    }

    $text = ($ParagraphLines -join ' ').Trim()
    if ($text.Length -gt 0) {
        $Blocks.Add([pscustomobject]@{
            type = 'paragraph'
            text = $text
        })
    }
    $ParagraphLines.Clear()
}

function Add-ListBlock {
    param(
        [System.Collections.Generic.List[object]]$Blocks,
        [System.Collections.Generic.List[string]]$Items,
        [string]$Type
    )

    if ($Items.Count -eq 0) {
        return
    }

    $Blocks.Add([pscustomobject]@{
        type = $Type
        items = @($Items)
    })
    $Items.Clear()
}

function Add-TableBlock {
    param(
        [System.Collections.Generic.List[object]]$Blocks,
        [System.Collections.Generic.List[string]]$Rows
    )

    if ($Rows.Count -eq 0) {
        return
    }

    $parsedRows = @()
    foreach ($row in $Rows) {
        $trimmed = $row.Trim()
        if ($trimmed.StartsWith('|')) {
            $trimmed = $trimmed.Substring(1)
        }
        if ($trimmed.EndsWith('|')) {
            $trimmed = $trimmed.Substring(0, $trimmed.Length - 1)
        }

        $cells = @($trimmed -split '\|' | ForEach-Object { $_.Trim() })
        $isSeparator = $true
        foreach ($cell in $cells) {
            if ($cell -notmatch '^:?-{3,}:?$') {
                $isSeparator = $false
            }
        }

        if (-not $isSeparator) {
            $parsedRows += ,@($cells)
        }
    }

    if ($parsedRows.Count -gt 0) {
        $dataRows = [System.Collections.Generic.List[object]]::new()
        for ($index = 1; $index -lt $parsedRows.Count; $index++) {
            $dataRows.Add([string[]]$parsedRows[$index])
        }

        $Blocks.Add([pscustomobject]@{
            type = 'table'
            headers = [string[]]$parsedRows[0]
            rows = $dataRows.ToArray()
        })
    }
    $Rows.Clear()
}

function Convert-MarkdownFile {
    param(
        [System.IO.FileInfo]$File,
        [string]$SourcePrefix = 'book',
        [string]$Category = 'Chapters'
    )

    $lines = Get-Content $File.FullName
    $blocks = [System.Collections.Generic.List[object]]::new()
    $paragraphLines = [System.Collections.Generic.List[string]]::new()
    $listItems = [System.Collections.Generic.List[string]]::new()
    $orderedItems = [System.Collections.Generic.List[string]]::new()
    $tableRows = [System.Collections.Generic.List[string]]::new()
    $codeLines = [System.Collections.Generic.List[string]]::new()
    $inCodeBlock = $false
    $codeLanguage = ''
    $title = $File.BaseName

    foreach ($line in $lines) {
        if ($line -match '^```(.*)$') {
            if ($inCodeBlock) {
                $blocks.Add([pscustomobject]@{
                    type = 'code'
                    language = $codeLanguage
                    text = ($codeLines -join "`n")
                })
                $codeLines.Clear()
                $codeLanguage = ''
                $inCodeBlock = $false
            } else {
                Add-ParagraphBlock -Blocks $blocks -ParagraphLines $paragraphLines
                Add-ListBlock -Blocks $blocks -Items $listItems -Type 'list'
                Add-ListBlock -Blocks $blocks -Items $orderedItems -Type 'orderedList'
                Add-TableBlock -Blocks $blocks -Rows $tableRows
                $inCodeBlock = $true
                $codeLanguage = $Matches[1].Trim()
            }
            continue
        }

        if ($inCodeBlock) {
            $codeLines.Add($line)
            continue
        }

        if ($line -match '^(#{1,4})\s+(.+)$') {
            Add-ParagraphBlock -Blocks $blocks -ParagraphLines $paragraphLines
            Add-ListBlock -Blocks $blocks -Items $listItems -Type 'list'
            Add-ListBlock -Blocks $blocks -Items $orderedItems -Type 'orderedList'
            Add-TableBlock -Blocks $blocks -Rows $tableRows

            $level = $Matches[1].Length
            $text = $Matches[2].Trim()
            if ($level -eq 1) {
                $title = $text
            } else {
                $blocks.Add([pscustomobject]@{
                    type = 'heading'
                    level = $level
                    text = $text
                })
            }
            continue
        }

        if ($line -match '^\s*-\s+(.+)$') {
            Add-ParagraphBlock -Blocks $blocks -ParagraphLines $paragraphLines
            Add-ListBlock -Blocks $blocks -Items $orderedItems -Type 'orderedList'
            Add-TableBlock -Blocks $blocks -Rows $tableRows
            $listItems.Add($Matches[1].Trim())
            continue
        }

        if ($line -match '^\s*\d+\.\s+(.+)$') {
            Add-ParagraphBlock -Blocks $blocks -ParagraphLines $paragraphLines
            Add-ListBlock -Blocks $blocks -Items $listItems -Type 'list'
            Add-TableBlock -Blocks $blocks -Rows $tableRows
            $orderedItems.Add($Matches[1].Trim())
            continue
        }

        if ($line -match '^\s*\|.*\|\s*$') {
            Add-ParagraphBlock -Blocks $blocks -ParagraphLines $paragraphLines
            Add-ListBlock -Blocks $blocks -Items $listItems -Type 'list'
            Add-ListBlock -Blocks $blocks -Items $orderedItems -Type 'orderedList'
            $tableRows.Add($line)
            continue
        }

        if ($line -match '^>\s*(.+)$') {
            Add-ParagraphBlock -Blocks $blocks -ParagraphLines $paragraphLines
            Add-ListBlock -Blocks $blocks -Items $listItems -Type 'list'
            Add-ListBlock -Blocks $blocks -Items $orderedItems -Type 'orderedList'
            Add-TableBlock -Blocks $blocks -Rows $tableRows
            $blocks.Add([pscustomobject]@{
                type = 'quote'
                text = $Matches[1].Trim()
            })
            continue
        }

        if ([string]::IsNullOrWhiteSpace($line)) {
            Add-ParagraphBlock -Blocks $blocks -ParagraphLines $paragraphLines
            Add-ListBlock -Blocks $blocks -Items $listItems -Type 'list'
            Add-ListBlock -Blocks $blocks -Items $orderedItems -Type 'orderedList'
            Add-TableBlock -Blocks $blocks -Rows $tableRows
            continue
        }

        $paragraphLines.Add($line.Trim())
    }

    Add-ParagraphBlock -Blocks $blocks -ParagraphLines $paragraphLines
    Add-ListBlock -Blocks $blocks -Items $listItems -Type 'list'
    Add-ListBlock -Blocks $blocks -Items $orderedItems -Type 'orderedList'
    Add-TableBlock -Blocks $blocks -Rows $tableRows

    return [pscustomobject]@{
        slug = ConvertTo-Slug ($Category + '-' + $File.BaseName)
        shortTitle = Get-ShortTitle -Title $title -File $File -Category $Category
        title = $title
        summary = Get-Summary @($blocks)
        source = $SourcePrefix + '/' + $File.Name
        category = $Category
        blocks = @($blocks)
    }
}

$chapterFiles = Get-ChildItem -Path $book -File -Filter '*.md' | Sort-Object Name
$appendixPath = Join-Path $book 'appendices'
$appendixFiles = Get-ChildItem -Path $appendixPath -File -Filter '*.md' | Sort-Object Name
$chapters = @(
    $chapterFiles | ForEach-Object { Convert-MarkdownFile -File $_ -SourcePrefix 'book' -Category 'Chapters' }
    $appendixFiles | ForEach-Object { Convert-MarkdownFile -File $_ -SourcePrefix 'book/appendices' -Category 'Appendices' }
)
$json = $chapters | ConvertTo-Json -Depth 20
$content = @"
// Generated by scripts/sync-manual-page-content.ps1.
// Do not edit manually. Update book/*.md and rerun npm run content:sync.

export const manualChapters = $json;
"@

$content = $content -replace "`r`n", "`n" -replace "`r", "`n"
[System.IO.File]::WriteAllText($output, $content, [System.Text.UTF8Encoding]::new($false))
Write-Host "Wrote $output from $($chapters.Count) chapter file(s)."
