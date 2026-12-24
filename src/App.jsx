import { useEffect } from 'react'
import './App.css'
import MainPage from './pages/MainPage/MainPage.jsx'
import DistrictPage from './pages/DistrictPage/DistrictPage.jsx'
import { findDistrict } from './pages/DistrictPage/districts.js'
import ServicesPage from './pages/ServicesPage/ServicesPage.jsx'
import LocationPage from './pages/LocationPage/LocationPage.jsx'
import { currentPath } from './utils/url.js'

/*
 * 화면 고르기 — 라이브러리 없이 주소(pathname)를 보고 페이지를 정한다 (사용자 결정)
 * 링크를 누르면 페이지를 새로 불러오므로, 새로고침해도 같은 화면이 나온다.
 *   /                                         화면 1 메인
 *   /paldal, /gwonseon, /jangan, /yeongtong   화면 2 구 보건소
 *   /services?open=…                          화면 3 통합민원
 *   /location?gu=…                            화면 4 위치·교통 (구 값이 없거나 틀리면 팔달)
 * 그 밖의 주소는 메인을 보여 준다.
 *
 * 접근성 (KWCAG 2.2, 2026-12-24)
 *   - 화면마다 다른 브라우저 제목: 「팔달보건소 - 수원시보건소」, 메인은 「수원시보건소」
 *   - 「본문 바로가기」: Tab을 처음 누르면 나타나고, 누르면 메뉴를 건너뛰고 본문(main)으로 간다
 */
const SITE_NAME = '수원시보건소'

// 주소에 맞는 화면과 브라우저 제목
function findPage() {
  const path = currentPath()
  const district = findDistrict(path.slice(1))

  if (district) return { title: district.title, page: <DistrictPage district={district} /> }
  if (path === '/services') return { title: '통합민원', page: <ServicesPage /> }
  if (path === '/location') {
    const gu = new URLSearchParams(window.location.search).get('gu')
    const target = findDistrict(gu) ?? findDistrict('paldal')
    return { title: `${target.title} 위치·교통`, page: <LocationPage district={target} /> }
  }
  return { title: null, page: <MainPage /> }
}

function App() {
  const { title, page } = findPage()

  useEffect(() => {
    document.title = title ? `${title} - ${SITE_NAME}` : SITE_NAME
  }, [title])

  return (
    <>
      <a className="skip-link" href="#main-content">
        본문 바로가기
      </a>
      {page}
    </>
  )
}

export default App
