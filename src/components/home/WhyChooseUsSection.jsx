import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
const VIDEO_ID = 'M7lc1UVf-VE'; // replace with your own YouTube video ID

function VideoPopup({ onClose }) {
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="Gym video" onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 999999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,.9)' }}>
      {/* 16:9 box that fits both narrow and short screens */}
      <div onClick={(event) => event.stopPropagation()}
        style={{ position: 'relative', width: 'min(960px, 100%, calc((100vh - 120px) * 16 / 9))', aspectRatio: '16 / 9' }}>
        <button type="button" onClick={onClose} aria-label="Close video" autoFocus
          style={{ position: 'absolute', right: 0, bottom: '100%', marginBottom: 8, width: 44, height: 44, padding: 0, border: 0, background: '#ff4d24', color: '#fff', fontSize: 28, lineHeight: 1, cursor: 'pointer' }}>
          ×
        </button>
        <iframe src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`} title="Gym video"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          style={{ width: '100%', height: '100%', border: 0 }} />
      </div>
    </div>,
    document.body
  );
}

export default function WhyChooseUsSection() {
  const [isOpen, setIsOpen] = useState(false);
  const openVideo = (event) => {
    event.preventDefault();
    setIsOpen(true);
  };
  return (
    <>
      <section className="content-section layout-top-section block block-why-choose-us-row-1 layout-section-full_width layout-section-stretched section-wrap layout-section-height-default layout-section-height-default pxl-row-scroll-none pxl-full-content-with-space-none pxl-section-smoke_particles-no pxl-bg-color-none pxl-section-overlay-none pxl-column-overflow-hidden-no" data-id="why-choose-us-row-1" data-element_type="section" data-e-type="section" data-settings={"{\"stretch_section\":\"section-stretched\"}"}>
        {" "}
        <div className="section-container layout-column-gap-no ">
          {" "}
          <div className="content-column layout-col-50 layout-top-column block block-why-choose-us-column-1 pxl-column-none pxl-section-offset-none" data-id="why-choose-us-column-1" data-element_type="column" data-e-type="column">
            {" "}
            <div className="layout-widget-wrap block-populated">
              {" "}
              <div className="block block-why-choose-us-video-player-1 layout-widget layout-widget-pxl_video_player" data-id="why-choose-us-video-player-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_video_player.default">
                {" "}
                <div className="widget-content">
                  {" "}
                  <div className="pxl-video-player pxl-video-player1 pxl-video-style5 " data-wow-delay="ms">
                    {" "}
                    <div className="pxl-video--inner">
                      {" "}
                      <div className="pxl-video--holder">
                        {" "}
                        <div className="pxl-video--imagebg bg-image bg-kettlebell-training" />
                        {" "}
                      </div>
                      {" "}
                      <div className="btn-video-wrap p-center">
                        {" "}
                        <a className="btn-video style5" href="#" aria-label="Play video" onClick={openVideo}>
                          {" "}
                          <i className="caseicon-play1" />
                          {" "}
                          <span className="line-video-animation line-video-1" />
                          {" "}
                          <span className="line-video-animation line-video-2" />
                          {" "}
                          <span className="line-video-animation line-video-3" />
                          {" "}
                        </a>
                        {" "}
                        <a href="#" className="btn-video-text pxl-label pxl-ml-20" aria-label="Play video" onClick={openVideo}>
                          <PlayArrowIcon />
                        </a>
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="content-column layout-col-50 layout-top-column block block-why-choose-us-column-2 pxl-column-none pxl-section-offset-none" data-id="why-choose-us-column-2" data-element_type="column" data-e-type="column">
            {" "}
            <div className="layout-widget-wrap block-populated">
              {" "}
              <div className="block block-why-choose-us-icon-box-1 layout-widget__width-initial layout-widget-mobile__width-inherit layout-widget layout-widget-pxl_icon_box" data-id="why-choose-us-icon-box-1" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_icon_box.default">
                {" "}
                <div className="widget-content">
                  {" "}
                  <div className="pxl-icon-box pxl-icon-box2 active " data-wow-delay="ms">
                    {" "}
                    <div className="pxl-item--inner">
                      {" "}
                      <div className="pxl-item--holder pxl-item--front">
                        {" "}
                        <div className="pxl-item--holder-inner">
                          {" "}
                          <div className="pxl-item--icon">
                            {" "}
                            <i aria-hidden="true" className="flaticon flaticon-gym" />
                          </div>
                          {" "}
                          <h5 className="pxl-item--title el-empty">
                            22,000 square feet Gym
                          </h5>
                          {" "}
                          <div className="pxl-item--description el-empty">
                            Take advantage of our spacious gym equipped with a wide range of gym fitness machines so you can achieve the maximum benefits from your workouts.
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="pxl-item--holder pxl-item--backdrop">
                        {" "}
                        <div className="pxl-item--holder-inner">
                          {" "}
                          <div className="pxl-item--icon">
                            {" "}
                            <i aria-hidden="true" className="flaticon flaticon-gym" />
                          </div>
                          {" "}
                          <h5 className="pxl-item--title el-empty">
                            22,000 square feet Gym
                          </h5>
                          {" "}
                          <div className="pxl-item--description el-empty">
                            Take advantage of our spacious gym equipped with a wide range of gym fitness machines so you can achieve the maximum benefits from your workouts.
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="block block-why-choose-us-icon-box-2 layout-widget__width-initial layout-widget-mobile__width-inherit layout-widget layout-widget-pxl_icon_box" data-id="why-choose-us-icon-box-2" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_icon_box.default">
                {" "}
                <div className="widget-content">
                  {" "}
                  <div className="pxl-icon-box pxl-icon-box2  " data-wow-delay="ms">
                    {" "}
                    <div className="pxl-item--inner">
                      {" "}
                      <div className="pxl-item--holder pxl-item--front">
                        {" "}
                        <div className="pxl-item--holder-inner">
                          {" "}
                          <div className="pxl-item--icon">
                            {" "}
                            <i aria-hidden="true" className="flaticon flaticon-fitness" />
                          </div>
                          {" "}
                          <h5 className="pxl-item--title el-empty">
                            State of the Art Equipment
                          </h5>
                          {" "}
                          <div className="pxl-item--description el-empty">
                            {"We are well equipped with the most up-to-date equipment & sound systems to enhance your class experience. Studios are designed for high-intensity classes."}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="pxl-item--holder pxl-item--backdrop">
                        {" "}
                        <div className="pxl-item--holder-inner">
                          {" "}
                          <div className="pxl-item--icon">
                            {" "}
                            <i aria-hidden="true" className="flaticon flaticon-fitness" />
                          </div>
                          {" "}
                          <h5 className="pxl-item--title el-empty">
                            State of the Art Equipment
                          </h5>
                          {" "}
                          <div className="pxl-item--description el-empty">
                            {"We are well equipped with the most up-to-date equipment & sound systems to enhance your class experience. Studios are designed for high-intensity classes."}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="block block-why-choose-us-icon-box-3 layout-widget__width-initial layout-widget-mobile__width-inherit layout-widget layout-widget-pxl_icon_box" data-id="why-choose-us-icon-box-3" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_icon_box.default">
                {" "}
                <div className="widget-content">
                  {" "}
                  <div className="pxl-icon-box pxl-icon-box2  " data-wow-delay="ms">
                    {" "}
                    <div className="pxl-item--inner">
                      {" "}
                      <div className="pxl-item--holder pxl-item--front">
                        {" "}
                        <div className="pxl-item--holder-inner">
                          {" "}
                          <div className="pxl-item--icon">
                            {" "}
                            <i aria-hidden="true" className="flaticon flaticon-waist" />
                          </div>
                          {" "}
                          <h5 className="pxl-item--title el-empty">
                            programs for weight loss
                          </h5>
                          {" "}
                          <div className="pxl-item--description el-empty">
                            {"We Have special & high priority program for who want to loose weight. We consult with physicians & dieticians & provide training according to Your requirement"}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="pxl-item--holder pxl-item--backdrop">
                        {" "}
                        <div className="pxl-item--holder-inner">
                          {" "}
                          <div className="pxl-item--icon">
                            {" "}
                            <i aria-hidden="true" className="flaticon flaticon-waist" />
                          </div>
                          {" "}
                          <h5 className="pxl-item--title el-empty">
                            programs for weight loss
                          </h5>
                          {" "}
                          <div className="pxl-item--description el-empty">
                            {"We Have special & high priority program for who want to loose weight. We consult with physicians & dieticians & provide training according to Your requirement"}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="block block-why-choose-us-icon-box-4 layout-widget__width-initial layout-widget-mobile__width-inherit layout-widget layout-widget-pxl_icon_box" data-id="why-choose-us-icon-box-4" data-element_type="widget" data-e-type="widget" data-widget_type="pxl_icon_box.default">
                {" "}
                <div className="widget-content">
                  {" "}
                  <div className="pxl-icon-box pxl-icon-box2 active " data-wow-delay="ms">
                    {" "}
                    <div className="pxl-item--inner">
                      {" "}
                      <div className="pxl-item--holder pxl-item--front">
                        {" "}
                        <div className="pxl-item--holder-inner">
                          {" "}
                          <div className="pxl-item--icon">
                            {" "}
                            <i aria-hidden="true" className="flaticon flaticon-pilates" />
                          </div>
                          {" "}
                          <h5 className="pxl-item--title el-empty">
                            State of the Art Equipment
                          </h5>
                          {" "}
                          <div className="pxl-item--description el-empty">
                            {"We are well equipped with the most up-to-date equipment & sound systems to enhance your class experience. Studios are designed for high-intensity classes."}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="pxl-item--holder pxl-item--backdrop">
                        {" "}
                        <div className="pxl-item--holder-inner">
                          {" "}
                          <div className="pxl-item--icon">
                            {" "}
                            <i aria-hidden="true" className="flaticon flaticon-pilates" />
                          </div>
                          {" "}
                          <h5 className="pxl-item--title el-empty">
                            State of the Art Equipment
                          </h5>
                          {" "}
                          <div className="pxl-item--description el-empty">
                            {"We are well equipped with the most up-to-date equipment & sound systems to enhance your class experience. Studios are designed for high-intensity classes."}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {isOpen && <VideoPopup onClose={() => setIsOpen(false)} />}
    </>
  );
}