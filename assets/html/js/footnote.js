// libraries: jquery
// arguments: $
$(document).ready(function () {
  // Gap between the footnote reference and the preview popup, in pixels.
  var GAP = 10;

  $(".footnote-ref").hover(
    function () {
      var $ref = $(this);
      var id = $ref.attr("href");
      var footnoteContent = $(id).clone().find("a").remove().end().html();

      var $preview = $ref.next(".footnote-preview");

      // Position the preview against the viewport rather than the reference's
      // containing block. A reference inside a table (or any element with
      // non-visible overflow, e.g. the scrollable wide-table wrapper) would clip
      // an absolutely-positioned preview at the container edge and grow the
      // container's scroll extent. A fixed preview is laid out in viewport
      // coordinates, so it escapes the clip and does not affect scroll extents.
      $preview.html(footnoteContent).css({
        display: "block",
        position: "fixed",
        left: 0,
        top: 0,
        transform: "none",
      });

      repositionPreview($preview, $ref);

      // Keep the preview anchored to the reference while it is visible.
      $(window).on(
        "scroll.footnotePreview resize.footnotePreview",
        function () {
          repositionPreview($preview, $ref);
        },
      );
    },
    function () {
      $(window).off("scroll.footnotePreview resize.footnotePreview");

      var $preview = $(this).next(".footnote-preview");
      $preview.css({
        display: "none",
        position: "",
        left: "",
        top: "",
        transform: "",
        "--arrow-left": "",
      });
    },
  );

  function repositionPreview($preview, $ref) {
    var refRect = $ref[0].getBoundingClientRect();
    var previewRect = $preview[0].getBoundingClientRect();
    var viewportWidth = $(window).width();

    // Center the preview under the reference, then clamp it into the viewport.
    var refCenter = refRect.left + refRect.width / 2;
    var left = refCenter - previewRect.width / 2;
    left = Math.min(left, viewportWidth - previewRect.width - GAP);
    left = Math.max(left, GAP);

    $preview.css({
      left: left + "px",
      top: refRect.bottom + GAP + "px",
    });

    // Point the arrow at the reference, clamped to the preview's own width.
    var arrowLeft = refCenter - left;
    arrowLeft = Math.min(Math.max(arrowLeft, GAP), previewRect.width - GAP);
    $preview.css("--arrow-left", arrowLeft + "px");
  }
});
